# Build context MUST be the repository root (not apps/api).
# Railway: Root Directory = empty; Config file = /apps/api/railway.json; Dockerfile = apps/api/Dockerfile
FROM node:22-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install pnpm
RUN corepack enable && corepack prepare pnpm@8.15.9 --activate

# Copy package files (include vendored xlsx tarball — file: dependency in apps/api/package.json)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json ./apps/api/
COPY vendor/sheetjs/xlsx-0.20.3.tgz ./vendor/sheetjs/xlsx-0.20.3.tgz

# Install API workspace and its dependency tree only
RUN pnpm install --frozen-lockfile --filter @supplify/api...

# Production image — copy only runtime-needed API files.
# Dependencies come straight from the deps stage and source straight from the build context.
# (An intermediate stage that copied node_modules plus the whole repo doubled the build cache.)
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 supplify

COPY --from=deps --chown=supplify:nodejs /app/node_modules ./node_modules
COPY --from=deps --chown=supplify:nodejs /app/apps/api/node_modules ./apps/api/node_modules
COPY --chown=supplify:nodejs apps/api/package.json ./apps/api/package.json
COPY --chown=supplify:nodejs apps/api/src ./apps/api/src
COPY --chown=supplify:nodejs apps/api/db/migrations ./apps/api/db/migrations
# Full scripts tree: migrate.js, role/org backfills, and Railway shell one-offs (run-migration.js)
COPY --chown=supplify:nodejs apps/api/scripts ./apps/api/scripts
# Shared with web; required at runtime by apps/api/src/lib/legal-documents.js
COPY --chown=supplify:nodejs legal-pack-version.json ./legal-pack-version.json
# Railway runtime defaults (api.env per env) + in-process cron config (CRONS_ENABLED, CRON_*)
COPY --chown=supplify:nodejs deploy/railway ./deploy/railway

# Writable local upload root (STORAGE_DRIVER=local). Mount a Railway volume here for persistence.
RUN mkdir -p /app/uploads && chown supplify:nodejs /app/uploads

USER supplify

EXPOSE 4000

# Listen on Railway-injected PORT at runtime (see deploy/railway/development/api.env)
CMD ["node", "apps/api/src/server.js"]
