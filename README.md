# {{projectName}}

Node.js REST API built with [Hono](https://hono.dev/) and TypeScript using Clean Architecture.

## Architecture

```
src/
├── app.ts              ← Hono app setup (middleware, routes)
├── server.ts           ← Entry point (@hono/node-server)
├── features/           ← Feature modules (controller → service → repository)
│   └── example/
├── shared/             ← Cross-cutting concerns (middleware, errors, utils)
└── core/               ← App-wide infrastructure (database, config, types)
```

Each feature follows the **controller → service → repository** pattern:

- **Controller** — Handles HTTP context, delegates to service
- **Service** — Business logic and validation
- **Repository** — Data access (in-memory, swap for database)

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled output |

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| GET | `/api/examples` | List all examples |
| GET | `/api/examples/:id` | Get example by ID |
| POST | `/api/examples` | Create new example |
