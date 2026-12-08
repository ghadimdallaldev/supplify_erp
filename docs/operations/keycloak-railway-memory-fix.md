# Keycloak Railway memory & postgres fix

**Date:** 2026-06-07  
**Scope:** All Railway Keycloak services (dev, preprod, staging, prod).

## Summary

Railway metrics showed Keycloak memory climbing to **7–10 GB** then OOM/restart, while API/web/Postgres/Redis stayed flat. Fixes: block `start-dev`, cap JVM heap, build Dockerfile with `--db=postgres`, and use **runtime postgres start** on non-prod (`KEYCLOAK_USE_OPTIMIZED=false`).

## Root causes

| Issue                                          | Effect                                                                 |
| ---------------------------------------------- | ---------------------------------------------------------------------- |
| `start-dev` + no JVM cap                       | Uncapped heap growth → OOM loop                                        |
| `--optimized` with H2-built image              | `URL format error ... jdbc:postgresql`                                 |
| Dockerfile `grep keycloak.conf` false negative | Build failed after successful `kc.sh build` — stale image kept running |
| `KC_PROXY=edge` on dashboard                   | Deprecated; use `KC_PROXY_HEADERS=xforwarded`                          |

Not caused by: API crons, Postgres keepalive, or idle web tabs.

## Current configuration (all envs)

|                          | dev / preprod / staging                      | production                                   |
| ------------------------ | -------------------------------------------- | -------------------------------------------- |
| `KEYCLOAK_USE_OPTIMIZED` | `false`                                      | `false` (runtime postgres; same as non-prod) |
| Start                    | `kc.sh start --db=postgres` + JDBC           | same                                         |
| JVM                      | `-Xmx512m`, metaspace 192m                   | `-Xmx512m`, metaspace 192m (fixed; no %)     |
| Metrics                  | off                                          | on                                           |
| Start command            | `railway-entrypoint.sh start --import-realm` | same                                         |

Dockerfile (all envs): `kc.sh build --db=postgres --health-enabled=true`.

## Never sleep Keycloak (2026-12-08)

Railway "App Sleeping" (serverless) was on for the Keycloak services. After a few idle minutes Railway stopped the container, and the next sign-in had to wait for a full JVM cold start: the Android Custom Tab showed Keycloak's "bootstrap … will retry in 1 second" page, and sign-in took 20–60 s.

- `sleepApplication` was set to `false` on the Keycloak service in development, preprod and production through the Railway API (`serviceInstanceUpdate`). The setting reads `false` in all three, but it only applies to a new deployment: the deployments already running in preprod and production kept sleeping. Each environment needs a successful fresh Keycloak deploy, and then 15+ idle minutes without the deployment showing `SLEEPING`, before it counts as fixed.
- It is also written in `deploy/railway/{development,preprod,production}/keycloak/railway.json` (`deploy.sleepApplication: false`), but those files are documentation only today: none of the three Keycloak services has a Railway config file path set (`railwayConfigFile` is empty), so Railway uses the service settings, the Dockerfile's default `KEYCLOAK_BUILD_ID` and a 5-minute health window, not the values in `railway.json`. Change the service settings in Railway, or point the service at its `railway.json`, if they must differ.
- Cost: the 512 MB heap now runs all the time. That is the price of a sign-in page that answers immediately; do not re-enable sleeping on Keycloak.

## Local cache, no cluster (2026-12-08)

The first preprod deploy after the theme change built fine but failed its health check: the new container tried to join the previous one through Keycloak's default clustered cache (JGroups, discovered through the `JGROUPS_PING` table in the database), timed out because the old container was asleep, logged `Split-brain detected … this node is in the losing partition` and never became ready. Railway kept the old deployment serving.

Railway runs a single Keycloak replica, so clustering buys nothing. The image now builds with `kc.sh build --cache=local` and the entrypoint starts with `--cache=local` (and drops any `KC_CACHE` / `KC_CACHE_STACK` dashboard variable). User sessions are persisted in the database by Keycloak 26, so a restart does not sign people out. If Keycloak ever runs more than one replica, this must change back to a clustered cache with a per-environment `cache-embedded-cluster-name`.

## Hosted page theme

The `email-otp` login theme (`deploy/keycloak/providers/email-otp/src/main/resources/theme/email-otp/login/resources/css/supplify-mobile.css`) is built into the Keycloak image by the Dockerfile's Maven stage, so a theme change ships with the next Keycloak deploy. Since 2026-12-08 it uses the app palette (paper `#F3F1F9`, ink `#172F31`, brand `#6549CE`), shows the Supplify mark and wordmark instead of the realm name (which read "supplify-prod" in production), lays out as a full-width form on phones and as a card beside the brand panel on desktop, and styles the register page. Preview locally against a running realm with Playwright by routing the CSS request to the working copy.

## Key env vars (Keycloak service)

```env
# All envs
KC_PROXY_HEADERS=xforwarded
KC_HOSTNAME=<public-hostname>
PGHOST=${{Postgres-<env>.PGHOST}}
PGPORT=${{Postgres-<env>.PGPORT}}
PGUSER=${{Postgres-<env>.PGUSER}}
PGPASSWORD=${{Postgres-<env>.PGPASSWORD}}

# Non-prod
KEYCLOAK_USE_OPTIMIZED=false
JAVA_OPTS_APPEND=-Xms128m -Xmx512m -XX:MaxMetaspaceSize=192m -XX:+UseContainerSupport -XX:+ExitOnOutOfMemoryError

# Prod (same fixed heap — MaxRAMPercentage caused multi-GB Railway bills)
KEYCLOAK_USE_OPTIMIZED=false
JAVA_OPTS_APPEND=-Xms128m -Xmx512m -XX:MaxMetaspaceSize=192m -XX:+UseContainerSupport -XX:+ExitOnOutOfMemoryError
```

**Remove from dashboard:** `KC_PROXY`, `KC_DB`, `DATABASE_URL`.

## Theme file caching (2026-12-08)

Keycloak serves theme resources with `Cache-Control: max-age=2592000` (30 days), under `/resources/<version>/login/email-otp/...`. The `<version>` segment did not change between deploys (dev kept `uvmw9` through several redeploys on 2026-12-08). A browser or phone that loaded the sign-in page before a theme change therefore kept the old CSS: prod still showed the cream card after the redesign shipped. `theme.properties` now lists every style and script with a `?v=YYYYMMDD` suffix. Keycloak ignores the query when serving the file, but it changes the URL. **Bump `?v=` in `deploy/keycloak/providers/email-otp/src/main/resources/theme/email-otp/login/theme.properties` whenever a theme CSS or JS file changes.**

## Apply

```bash
KEYCLOAK_ADMIN_PASSWORD=<secret> pnpm railway:keycloak:sync -- development
# repeat: preprod | staging | production
```

Redeploy Keycloak per environment. Clear build cache if H2 errors persist.

## Verify

**Logs (good):**

```text
Keycloak railway-entrypoint.sh v3
Keycloak start mode: runtime postgres (no --optimized)
Listening on: http://0.0.0.0:8080
```

**URLs (dev example):**

```text
https://keycloak-development-4942.up.railway.app/health/ready
https://keycloak-development-4942.up.railway.app/realms/Supplify/.well-known/openid-configuration
```

**Metrics:** Keycloak RSS flat ~350–700 MB (non-prod), not sawtooth to multi-GB.

## Rollback

Revert git + redeploy previous image. Do not revert to `start-dev` (restores memory growth). Realm data in Postgres `keycloak` DB is preserved.

## Related files

- `deploy/railway/keycloak/Dockerfile`
- `deploy/railway/keycloak/railway-entrypoint.sh`
- `deploy/railway/<env>/keycloak.env`
- `deploy/railway/<env>/keycloak/railway.json`
- `deploy/railway/KEYCLOAK_RAILWAY_MEMORY_NOTES.md`
- `deploy/railway/KEYCLOAK_RAILWAY_DB_NOTES.md`
- `deploy/railway/keycloak/RAILWAY_SETUP.md`
- `scripts/railway-sync-keycloak.mjs`
