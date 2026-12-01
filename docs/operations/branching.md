# Branching & release workflow

| Branch    | Purpose                                      | Deploy target   |
| --------- | -------------------------------------------- | --------------- |
| `dev`     | Active development — docs, tests, seeds      | Railway dev     |
| `preprod` | Pre-production / UAT — **runtime code only** | Railway preprod |
| `prod`    | Production — **runtime code only**           | Railway prod    |

`main` is the GitHub default branch for history; **production releases use `prod`**, not `main`.

## Release chain (required order)

```
dev  ──promote──►  preprod  ──UAT sign-off──►  prod
```

**Never merge `dev` directly into `prod`.** Production must only receive the **already-pruned** preprod tree so it stays free of docs, tests, dev scripts, and local tooling.

From a clean **`dev`** working tree:

```bash
# 1) UAT environment
node scripts/promote-release.mjs --tier preprod

# 2) After preprod UAT passes, use the full SHA that was tested
node scripts/promote-release.mjs --tier prod --uat-commit <approved-preprod-sha>
```

Each promote:

1. Merges the **source** branch (`dev` → preprod, `preprod` → prod)
2. Syncs `apps/` + migrations from that source
3. Runs `scripts/prune-release-tree.mjs` (removes docs, tests, seeds, e2e, local docker, etc.)
4. Commits the pruned tree on a local `release/<tier>-<sha>` branch

Review the candidate diff, push the candidate branch, and open a pull request into the target branch. A production candidate requires the fetched preprod tip to match the UAT-approved SHA. Railway deploys when the reviewed pull request is merged into its tracked branch. [Railway environments](./railway-environments.md)

Repository administrators should protect `dev`, `main`, `preprod`, and `prod` with a ruleset that blocks deletion and force pushes and requires pull requests. Require review and the CI checks that actually run against the candidate and target branch. Verify the release-tree check on a sample preprod/prod pull request before making it required. Require UAT evidence and approval for the production merge. Confirm the active rules by reading each branch's effective rules after applying the ruleset.

## What the prune script removes (preprod & prod)

- `docs/`, `tests/`, `.github/`, `.cursor/`, `.cursorrules`, `.claude/`, `.husky/`
- Dev scripts, seed scripts (keeps `migrate.js`, `run-migration.js`, `sync-system-roles.mjs`)
- All `*.test.js` / `*.test.ts(x)` under `apps/`
- E2E routes, root `docker-compose.yml`, `docker/` (local dev stack)
- `scripts/promote-release.mjs` and `scripts/prune-release-tree.mjs` on the release branch itself

## Deployment

Generated Android APKs are build artifacts and must not be committed to `dev` or
promoted to release branches. Share them through EAS artifact links or dedicated
artifact storage. The repository ignores `*.apk` files.

Railway config and env templates: `deploy/railway/`. Guide: [railway.md](./railway.md).
