# BFF Architecture with Microservices

## Context
The app currently uses a single Express server handling all API concerns (workouts, demographics, whoop). The goal is to introduce a **BFF (Backend for Frontend)** layer that serves frontend-tailored endpoints, backed by three independent microservices that each own their domain and data.

## Architecture

| Service | Port | Responsibility |
|---|---|---|
| `services/workouts` | 3002 | Workouts CRUD, owns `workouts.db` |
| `services/demographics` | 3003 | Demographics CRUD, owns `demographics.db` |
| `services/whoop` | 3004 | Whoop integration (placeholder) |
| `bff` | 3001 | Frontend-tailored API; aggregates microservice calls |
| `client` | 5173 | React app, Vite proxies `/api` to BFF on 3001 (unchanged) |

The BFF takes port 3001 (same as old server), so the client's Vite proxy and API client require no changes to existing endpoints.

## Final Directory Structure
```
myFitnessProject/
  shared/src/fitness.ts          (add DashboardResponse type)
  bff/
    src/
      index.ts                   (Express on :3001, mounts /api/* routes)
      serviceClient.ts           (fetch helpers for calling microservices)
      routes/
        workouts.ts              (proxies to workouts service)
        demographics.ts          (proxies to demographics service)
        whoop.ts                 (proxies to whoop service)
        dashboard.ts             (aggregates workouts + demographics + whoop)
  services/
    workouts/
      src/
        index.ts                 (Express on :3002)
        db.ts                    (workouts table only)
        routes/workouts.ts       (moved from server)
    demographics/
      src/
        index.ts                 (Express on :3003)
        db.ts                    (demographics table only)
        routes/demographics.ts   (moved from server, fix `create_at` typo)
    whoop/
      src/
        index.ts                 (Express on :3004, single GET /status)
  server/                        (removed after migration)
```

## Implementation Steps

### Step 1: Create `services/workouts` workspace
- New `services/workouts/package.json` (deps: express, cors, better-sqlite3, shared)
- New `services/workouts/tsconfig.json` (extends tsconfig.base.json)
- New `services/workouts/src/db.ts` — only creates `workouts` table, DB at `services/workouts/data/workouts.db`
- Copy `server/src/routes/workouts.ts` to `services/workouts/src/routes/workouts.ts`
- New `services/workouts/src/index.ts` — Express on port 3002, mounts routes at `/workouts`

### Step 2: Create `services/demographics` workspace
- Same structure as workouts service but for demographics
- DB at `services/demographics/data/demographics.db`, only `demographics` table
- Fix the `create_at` → `created_at` typo from the original route file

### Step 3: Create `services/whoop` workspace
- Minimal service: Express on port 3004, single `GET /status` route
- No database needed

### Step 4: Add `DashboardResponse` type to `shared/src/fitness.ts`
```typescript
export interface DashboardResponse {
  profile: Demographic | null;
  summary: { totalWorkouts: number; totalCalories: number; totalMinutes: number };
  recentWorkouts: Workout[];
  whoopConnected: boolean;
}
```

### Step 5: Create `bff` workspace
- `bff/src/serviceClient.ts` — generic `serviceGet`, `servicePost`, `serviceDelete` helpers using native fetch, with configurable service URLs via env vars
- `bff/src/routes/workouts.ts` — thin proxy to workouts service
- `bff/src/routes/demographics.ts` — thin proxy to demographics service
- `bff/src/routes/whoop.ts` — thin proxy to whoop service
- `bff/src/routes/dashboard.ts` — aggregation endpoint: calls all three services in parallel via `Promise.all`, returns `DashboardResponse`
- `bff/src/index.ts` — Express on port 3001, CORS for localhost:5173, mounts all routes under `/api/*`

### Step 6: Update root `package.json`
- Update workspaces: `["shared", "client", "bff", "services/workouts", "services/demographics", "services/whoop"]`
- Update dev scripts to start all 5 processes via concurrently

### Step 7: Add `getDashboard()` to client API
- New function in `client/src/api/client.ts` that calls `GET /api/dashboard`

### Step 8: Remove old `server/` workspace

## Verification
1. Run `npm install` from root to set up new workspaces
2. Run `npm run dev` — all 5 processes should start
3. Test microservices directly: `curl http://localhost:3002/workouts`, `curl http://localhost:3003/demographics`, `curl http://localhost:3004/status`
4. Test BFF pass-through: `curl http://localhost:3001/api/workouts`
5. Test BFF aggregation: `curl http://localhost:3001/api/dashboard`
6. Test full stack: open `http://localhost:5173`, verify dashboard loads, log a workout, confirm it appears
