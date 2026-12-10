# Supplify v2

A modern restaurant & F&B supplier marketplace built with React, Node.js, and PostgreSQL.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- pnpm 8+
- Docker & Docker Compose

### 1. Clone and Install

```bash
git clone <repository-url>
cd supplify_erp
pnpm install
```

### 2. Environment Setup

```bash
# Copy environment files
cp apps/api/env.example apps/api/.env
cp apps/web/env.example apps/web/.env

# Edit the .env files with your configuration
```

### 3. Start Infrastructure

```bash
docker compose up -d
```

This starts:

- PostgreSQL (port 5432)
- Redis (port 6379)
- Keycloak (port 8180)
- MinIO (port 9000, console 9001)

### 4. Database Setup

```bash
# Run migrations
pnpm db:migrate

# Seed with sample data
pnpm db:seed
```

**Optional: Prodlike seed (full dataset + login accounts)**  
For a rich dev dataset (invoices, orders, inventories, reservations, quick lists) and Keycloak accounts for every restaurant/supplier, see [seed-prodlike.md](seed-prodlike.md). From repo root:

```bash
ALLOW_PRODLIKE_SEED=true pnpm run seed:prodlike
pnpm run seed:accounts    # Keycloak logins for all tenants (password: Supplify1!)
pnpm run seed:quick-lists # Quick lists for all restaurants
pnpm run seed:chats       # Conversations + messages between restaurant–supplier pairs
```

**Optional: Tier catalog (clean slate, 3 users per tenant)**  
Wipes commercial data and seeds one restaurant + one supplier per **Free / Silver / Gold** with prod-like volume. Password for all tier accounts: `Supplify1!` (e.g. `restaurant-gold@supplify.com`, `restaurant-gold-manager@supplify.com`, `restaurant-gold-purchaser@supplify.com`). Activity log rows are backfilled at end of seed. See [tenant-audit-log.md](../features/tenant-audit-log.md).

```bash
pnpm run seed:tier-catalog   # migrate + wipe + seed + Keycloak (if up)
pnpm run seed:features         # disputes, promotions/deals, reports (Gold tiers)
pnpm run seed:audit-backfill   # only if activity log empty after older seeds
```

### 5. Start Development Servers

```bash
# Start both API and web app
pnpm dev

# Or start individually
pnpm --filter @supplify/api dev
pnpm --filter @supplify/web dev
```

### 6. Access the Application

- **Web App**: http://localhost:5173
- **API**: http://localhost:4000
- **Keycloak Admin**: http://localhost:8180 (admin/admin)
- **MinIO Console**: http://localhost:9001 (minioadmin/minioadmin)

## 🏗️ Architecture

### Tech Stack

- **Frontend**: React 18 + Vite + TypeScript + Tailwind + shadcn/ui
- **Backend**: Node.js + Express + JavaScript (ESM)
- **Database**: PostgreSQL with raw SQL and migrations
- **Authentication**: Keycloak OIDC with server-side token handling
- **Storage**: MinIO for file uploads
- **State Management**: RTK Query
- **Styling**: Tailwind CSS, shared Radix-based primitives and OKLCH tokens. See the [web design contract](../../DESIGN.md).

### Project Structure

```
supplify_erp/
├── apps/
│   ├── api/                 # Node.js API server
│   │   ├── src/
│   │   │   ├── config/     # Environment configuration
│   │   │   ├── lib/        # Database, auth, utilities
│   │   │   ├── middlewares/# Express middlewares
│   │   │   └── routes/     # API route handlers
│   │   ├── db/
│   │   │   ├── migrations/ # SQL migration files
│   │   │   └── seed/       # Seed data
│   │   └── scripts/        # Migration and utility scripts
│   ├── web/                # React web/PWA application
│   │   ├── src/
│   │   │   ├── components/ # React components
│   │   │   ├── features/   # Redux slices
│   │   │   ├── pages/      # Page components
│   │   │   ├── services/   # RTK Query API
│   │   │   └── types/      # TypeScript types
│   │   └── public/         # Static assets
│   └── api-gateway/        # API gateway service
├── packages/               # Shared workspace packages (auth, config, database, types, utils, …)
├── deploy/                 # Railway env templates, Keycloak realm exports
├── docker/                 # Local Docker stack config
├── scripts/                # Dev, promote, Railway sync scripts
```

## 🔐 Authentication

The application uses Keycloak for authentication with server-side OIDC flow:

1. User visits `/auth/login`
2. Server redirects to Keycloak
3. User authenticates with Keycloak
4. Keycloak redirects to `/auth/callback`
5. Server exchanges code for tokens and sets HTTP-only cookies
6. User is redirected to the application

### Demo Accounts (Keycloak login only)

| Role           | Email                   | Password             |
| -------------- | ----------------------- | -------------------- |
| **Admin**      | admin@supplify.com      | SupplifyAdmin1!      |
| **Supplier**   | supplier@supplify.com   | SupplifySupplier1!   |
| **Restaurant** | restaurant@supplify.com | SupplifyRestaurant1! |

If **admin or demo login fails**, create or fix the demo users in Keycloak (Keycloak must be running):

```bash
pnpm run seed:demo-users
```

Then sign in again. If the realm was never imported with users, you can instead recreate Keycloak: `docker-compose up -d --force-recreate keycloak`.

Sign in via **Sign in with Keycloak** on the login page. Keycloak must be running (`docker-compose up -d`). Keycloak imports the realm only on first start. If **admin** or **supplier** login fails (wrong role or redirect back to login), recreate Keycloak so it re-imports the realm: `docker-compose up -d --force-recreate keycloak`. If the realm already existed, you may need to reset the Keycloak database (e.g. remove the `keycloak` DB in Postgres and run `infra/db/init.sql` again) so the next Keycloak start re-imports. The app also assigns admin/supplier role by demo email when the token has no roles.

## 🗄️ Database

The application uses PostgreSQL with a custom migration system:

- Migrations are stored in `apps/api/db/migrations/`
- Each migration is a timestamped SQL file
- Run migrations with `pnpm db:migrate`
- Seed data with `pnpm db:seed`

### Key Tables

- `app_user` - User accounts linked to Keycloak
- `supplier` - Supplier companies
- `restaurant` - Restaurant companies
- `product` - Product catalog
- `price` - Product pricing
- `inventory` - Stock levels
- `customer_order` - Orders placed by restaurants
- `order_item` - Individual items in orders

## 🔌 API

The API follows RESTful conventions with:

- Response envelope format: `{ ok: boolean, data: any, error: any, requestId: string }`
- Role-based access control (RBAC)
- Audit logging for all operations
- Input validation with Zod
- Rate limiting and CSRF protection

### Key Endpoints

- `GET /auth/me` - Get current user info
- `GET /api/products` - List products with filters
- `POST /api/orders` - Create new order
- `GET /api/orders` - List orders (role-aware)
- `GET /api/admin/dashboard` - Dashboard statistics

## 🛠️ Development

### Available Scripts

- `pnpm dev` - Start both API and web development servers
- `pnpm build` - Build all applications
- `pnpm lint` - Lint all code
- `pnpm test` - Run all tests in **watch mode** (use `pnpm test:all` / `pnpm test:ci` for CI)
- `pnpm test:all` - Run all tests once (alias for `pnpm test:ci`)
- `pnpm qa` - Full pre-deploy gate: lint + typecheck + tests + build
- `pnpm local:infra` - Start Docker infra only (no API/web)
- `pnpm db:migrate` - Run database migrations
- `pnpm db:seed` - Seed database with sample data
- `pnpm db:reset` - Reset database (drop, migrate, seed)

### UI Skills for Codex and Claude Code

Codex loads UI skills from `.agents/skills/`. This checkout also has matching copies in `.claude/skills/` for Claude Code. Git ignores the Claude Code copies, so a fresh checkout needs a local copy of those skill folders.

- Emil Kowalski's full collection covers interface design, animation, gestures, prototyping, UI stress testing, and Swift. [Source revision](https://github.com/emilkowalski/skills/tree/64eb3deb9a5fbfa041faf783e0bc3fd635872e9c/skills)
- Expo UI guidance includes `expo-animation`, `expo-brownfield`, `expo-design-system`, `expo-dom`, `expo-module`, `expo-native-ui`, `expo-overview`, `expo-project-structure`, `expo-router`, `expo-ui`, and `expo-web-to-native`. [Source revision](https://github.com/expo/skills/tree/c5e536273b6b4a7a3ad5dd9d74b6098c15138b21/plugins/expo/skills)

### Graphify for Codex

The repository includes the [Graphify skill](../../.agents/skills/graphify/SKILL.md) for exploring code and architecture. If `graphify --version` is unavailable, install the CLI with `uv tool install graphifyy`. In Codex, use `$graphify .` to build a repository graph.

Open `graphify-out/graph.html` for the interactive overview or query the full graph with `graphify query "How are orders created?"`. Graphify also writes `graphify-out/GRAPH_REPORT.md`. The output is local to each checkout. `.graphifyignore` keeps generated outputs, local assistant tooling, and duplicate checkouts out of the corpus.

### Environment Variables

#### API (.env)

```bash
PORT=4000
WEB_ORIGIN=http://localhost:5173
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/supplify
KEYCLOAK_BASE_URL=http://localhost:8180
KEYCLOAK_PUBLIC_URL=http://localhost:8180
KEYCLOAK_REALM=Supplify
KEYCLOAK_CLIENT_ID=supplify-api
KEYCLOAK_CLIENT_SECRET=changeme
SESSION_SECRET=supersecret
S3_ENDPOINT=http://localhost:9000
S3_PUBLIC_URL=http://localhost:9000
S3_BUCKET=supplify
# S3_BUCKETS=supplify,supplify-media
S3_ACCESS_KEY=minioadmin
S3_SECRET_KEY=minioadmin
NODE_ENV=development

# Driver live tracking (feature-flagged; set to true to enable each capability)
GPS_TRACKING_SESSIONS_ENABLED=false
GPS_OFFLINE_QUEUE_ENABLED=false
GPS_LIVE_EVENTS_ENABLED=false
GPS_GEOFENCE_ENABLED=false
GPS_MAX_ACCURACY_METERS=250
GPS_MAX_SPEED_KPH=160
GPS_BATCH_MAX_SIZE=100
GPS_MIN_SEND_INTERVAL_SECONDS=15
```

#### Web (.env)

```bash
VITE_API_URL=http://localhost:4000
```

## 🧪 Testing

**Before PR / CI:** use non-watch commands (see [QA automation guide](qa/testing-guide.md)).

```bash
# Full API unit suite (683 tests, no DB required)
pnpm test:api

# Full web unit suite
pnpm test:web

# API + web (CI / pnpm qa)
pnpm test:all

# Subsets
pnpm test:billing
pnpm test:rbac

# While developing (watch mode)
pnpm test:api:watch
pnpm test:web:watch
```

Single API file: `pnpm --filter @supplify/api test:api src/lib/subscription.test.js`

Do **not** use `pnpm test` or `pnpm --filter @supplify/api test` for final verification — those start Vitest in watch mode.

## 🚀 Deployment

### Production Build

```bash
pnpm build
```

### Railway deployment

Prepare local release candidates and submit the reviewed changes through a pull request. Railway deploys the merged release branch.

```bash
pnpm promote:preprod
pnpm promote:prod --uat-commit "$APPROVED_PREPROD_SHA"
```

See [railway-environments.md](../operations/railway-environments.md).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Write tests for new features
- Update documentation as needed
- Use conventional commit messages
- Ensure all tests pass before submitting PR

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues:

1. Check the [Issues](https://github.com/your-org/supplify-v2/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 🔄 Changelog

### v2.0.0

- Complete rewrite with modern tech stack
- Server-side Keycloak authentication
- Raw PostgreSQL with migrations
- React + Vite frontend
- RTK Query for state management
- Comprehensive RBAC system
- Audit logging
- File upload with MinIO
- CI/CD pipeline
