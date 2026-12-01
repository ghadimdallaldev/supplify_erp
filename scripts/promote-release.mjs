#!/usr/bin/env node
/**
 * Promote release branches: dev → preprod, then preprod → prod (never dev → prod).
 * Run from repo root on a clean dev branch:
 *   node scripts/promote-release.mjs --tier preprod
 *   node scripts/promote-release.mjs --tier prod --uat-commit <approved-preprod-sha>
 */
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

function run(cmd, opts = {}) {
  console.log(`> ${cmd}`)
  execSync(cmd, { cwd: ROOT, stdio: 'inherit', ...opts })
}

function runCapture(cmd) {
  return execSync(cmd, { cwd: ROOT, encoding: 'utf8' }).trim()
}

function hasUnmergedPaths(porcelain) {
  return porcelain.split('\n').some((line) => {
    if (!line.trim()) return false
    return line.slice(0, 2).includes('U')
  })
}

const tier = (() => {
  const i = process.argv.indexOf('--tier')
  if (i === -1 || !process.argv[i + 1]) {
    console.error('Usage: node scripts/promote-release.mjs --tier preprod|prod')
    process.exit(1)
  }
  const t = process.argv[i + 1]
  if (t !== 'preprod' && t !== 'prod') {
    console.error('--tier must be preprod or prod')
    process.exit(1)
  }
  return t
})()

const branch = tier
// preprod ← dev (full tree + prune). prod ← preprod only (UAT-signed runtime; never merge dev directly into prod).
const source = tier === 'prod' ? 'preprod' : 'dev'
const uatIndex = process.argv.indexOf('--uat-commit')
const approvedSha = uatIndex === -1 ? '' : (process.argv[uatIndex + 1] ?? '')
if (tier === 'prod' && !/^[a-f0-9]{40}$/i.test(approvedSha)) {
  console.error(
    'Production promotion requires --uat-commit with the exact SHA approved in preprod UAT.'
  )
  process.exit(1)
}

const dirty = runCapture('git status --porcelain')
if (dirty) {
  console.error('Working tree is not clean. Commit or stash changes before promoting.')
  process.exit(1)
}

const current = runCapture('git branch --show-current')
if (current !== 'dev') {
  console.error(`Run from the dev branch (current: ${current})`)
  process.exit(1)
}

run('git fetch origin')
const sourceCommit = runCapture(`git rev-parse --verify refs/remotes/origin/${source}`)
if (tier === 'prod' && sourceCommit.toLowerCase() !== approvedSha.toLowerCase()) {
  console.error(
    'The current preprod commit differs from the UAT-approved SHA. Reconfirm UAT before promoting.'
  )
  process.exit(1)
}
const candidate = `release/${tier}-${sourceCommit.slice(0, 12)}`
const pruneSrc = runCapture('git show HEAD:scripts/prune-release-tree.mjs')
console.log(`\nPreparing ${candidate} from ${source} for review into ${branch}\n`)
run(`git switch --no-track -c ${candidate} origin/${branch}`)
// Prefer dev on conflicts — release branches must not keep outdated prod/preprod copies.
try {
  run(`git merge ${sourceCommit} -m "merge(${source}): promote to ${branch}" -X theirs`)
} catch {
  // Release branches delete promote/prune scripts; dev keeps updating them.
  for (const rel of ['scripts/promote-release.mjs', 'scripts/prune-release-tree.mjs']) {
    if (fs.existsSync(path.join(ROOT, rel))) run(`git rm -f ${rel}`)
  }
  let stillDirty = runCapture('git status --porcelain')
  // Modify/delete conflicts: release branches pruned these; keep deletions.
  for (const pruned of ['docs', 'tests', 'apps/api/src/routes/e2e.routes.js']) {
    if (!hasUnmergedPaths(stillDirty)) break
    const abs = path.join(ROOT, pruned)
    if (fs.existsSync(abs) || stillDirty.includes(pruned.replace(/\\/g, '/'))) {
      run(`git rm -rf ${pruned}`)
      stillDirty = runCapture('git status --porcelain')
    }
  }
  if (hasUnmergedPaths(stillDirty)) {
    console.error('Merge has unresolved conflicts. Resolve manually, then re-run promote.')
    process.exit(1)
  }
  run('git commit --no-edit')
}

// Sync runtime tree from source branch before prune (preprod←dev, prod←preprod).
const syncRef = sourceCommit
run(`git checkout ${syncRef} -- apps/`)
run(`git checkout ${syncRef} -- apps/api/db/migrations`)
// package.json must come from source too — release branches keep a pruned copy without
// pnpm.overrides, which breaks `pnpm install --frozen-lockfile` in Railway Docker builds.
run(
  `git checkout ${syncRef} -- package.json apps/api/package.json apps/web/package.json pnpm-lock.yaml pnpm-workspace.yaml`
)

// Prune script is dev-only; restore from dev before running on the release branch.
fs.writeFileSync(path.join(ROOT, 'scripts/prune-release-tree.mjs'), pruneSrc)
run(`node scripts/prune-release-tree.mjs --tier ${tier}`)

run('git add -A')
const after = runCapture('git status --porcelain')
if (!after) {
  console.log('\nNothing to commit after prune — branch already up to date.\n')
} else {
  run(`git commit -m "chore(release): prune ${branch} tree for Railway deploy"`)
}

console.log(
  `\nLocal release candidate ${candidate} prepared. Review its diff before opening a PR into ${branch}.\n`
)
