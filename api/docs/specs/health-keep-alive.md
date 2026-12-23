# Spec: Health Endpoint Database Keep-Alive Query

This specification defines an update to the `/health` endpoint in the backend API so external uptime monitors (such as UptimeRobot) generate real table-level database activity on Supabase and prevent free-tier inactivity pausing.

---

## Objectives

1. **Real Table Activity**: Replace the constant-only `conn.authenticate()` (`SELECT 1+1`) check in `/health` with a lightweight 1-row read against the `types` table (`Type.findOne({ attributes: ['id'] })`).
2. **Preserve Existing HTTP Contract**: Keep the exact same response payloads and HTTP status codes (`200` when healthy, `503` when shutting down or when the database query fails), and support both `GET /health` and `HEAD /health` (used by UptimeRobot's default HTTP monitor).
3. **Zero Schema or Dependency Changes**: Reuse the existing `Type` Sequelize model and `types` table.

---

## Route Specification

- **Endpoint**: `GET /health` (Express also handles `HEAD /health` through the same route)
- **Healthy (`200 OK`)**:
  ```json
  {
    "status": "ok",
    "database": "connected"
  }
  ```
- **Shutting Down (`503 Service Unavailable`)**:
  ```json
  {
    "status": "unhealthy",
    "message": "Server is shutting down",
    "database": "unknown"
  }
  ```
- **Database Error (`503 Service Unavailable`)**:
  ```json
  {
    "status": "unhealthy",
    "message": "Database connection failed",
    "database": "disconnected"
  }
  ```

---

## Implementation Plan

- Update `api/src/app.ts` to import `Type` from `./infrastructure/persistence/sequelize` and execute `await Type.findOne({ attributes: ['id'] })` inside the `/health` handler.
- Works whether the `types` table has rows or is empty (`null` result still indicates a healthy connection and touches the `types` relation).

---

## Test Plan

1. **Unit Tests (`api/tests/unit/health.spec.ts`)**:
   - `GET /health` queries `Type.findOne({ attributes: ['id'] })` and returns `200` with `{ status: 'ok', database: 'connected' }`.
   - `HEAD /health` queries `Type.findOne({ attributes: ['id'] })` and returns `200`.
   - `GET /health` returns `503` with `{ status: 'unhealthy', message: 'Database connection failed', database: 'disconnected' }` when `Type.findOne` rejects.
   - `GET /health` returns `503` with `{ status: 'unhealthy', message: 'Server is shutting down', database: 'unknown' }` without querying the database when `isShuttingDown()` returns `true`.
2. **Integration Tests (`api/tests/integration/health.integration.spec.ts`)**:
   - Update the failure test spy from `conn.authenticate` to `Type.findOne`.
   - Add a `HEAD /health` test case.
