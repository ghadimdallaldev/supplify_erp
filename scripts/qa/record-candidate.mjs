import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '../..')
const workspaceParent = path.dirname(root)
const erpSource = /^(apps\/|packages\/|scripts\/qa\/|scripts\/mobile\/|tests\/|\.github\/workflows\/qa\.yml$|package\.json$|pnpm-)/
const nativeDocumentation = /^(docs\/|output\/|\.agents\/|\.claude\/|README(?:\.|$))/

function digest(bytes) {
  return createHash('sha256').update(bytes).digest('hex')
}

function git(directory, args) {
  return execFileSync('git', [
    '-c', `safe.directory=${directory.replaceAll('\\', '/')}`,
    '-c', 'core.excludesFile=/dev/null',
    '-C', directory, ...args,
  ], { encoding: 'utf8' })
}

function fileEntry(directory, relativePath) {
  const file = path.join(directory, relativePath)
  if (!existsSync(file)) return { path: relativePath, deleted: true }
  const bytes = readFileSync(file)
  return { path: relativePath, bytes: bytes.length, sha256: digest(bytes) }
}

function captureSource(directory, include) {
  const changed = git(directory, ['diff', '--name-only', '-z', 'HEAD']).split('\0')
  const untracked = git(directory, ['ls-files', '--others', '--exclude-standard', '-z']).split('\0')
  const paths = [...new Set([...changed, ...untracked])].filter((file) => file && include(file)).sort()
  const workingFiles = paths.map((file) => fileEntry(directory, file))
  const baseCommit = git(directory, ['rev-parse', 'HEAD']).trim()
  return { baseCommit, workingFiles, workingSourceSha256: digest(JSON.stringify({ baseCommit, workingFiles })) }
}

function listFiles(directory, relativeDirectory = '') {
  const entries = readdirSync(path.join(directory, relativeDirectory), { withFileTypes: true })
  return entries.flatMap((entry) => {
    const relativePath = relativeDirectory ? `${relativeDirectory}/${entry.name}` : entry.name
    return entry.isDirectory() ? listFiles(directory, relativePath) : [relativePath]
  })
}

const webDirectory = 'apps/web/dist'
const webRoot = path.join(root, webDirectory)
const webFiles = listFiles(webRoot).sort().map((file) => fileEntry(webRoot, file))
if (!webFiles.some((file) => file.path === 'index.html')) throw new Error('ERP web build is missing index.html')

const iosBundlePath = process.argv[2]
if (!iosBundlePath || !statSync(path.resolve(root, iosBundlePath)).isFile()) {
  throw new Error('Pass the working-tree iOS Hermes export bundle path')
}

console.log(JSON.stringify({
  recordedAt: new Date().toISOString(),
  scope: 'Local working-tree sources and build artifacts',
  erp: captureSource(root, (file) => erpSource.test(file)),
  android: captureSource(path.join(workspaceParent, 'supplify-mobile'), (file) => !nativeDocumentation.test(file)),
  ios: captureSource(path.join(workspaceParent, 'supplify-mobile-ios'), (file) => !nativeDocumentation.test(file)),
  builds: {
    web: { directory: webDirectory, fileCount: webFiles.length, treeSha256: digest(JSON.stringify(webFiles)) },
    iosHermesExport: fileEntry(root, iosBundlePath.replaceAll('\\', '/')),
    android: { runtime: 'Android 15/API 35 Expo Go', artifact: 'Local Metro bundle' },
  },
}, null, 2))
