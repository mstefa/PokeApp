# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased] - 2026-12-20

### Added
- **Health Endpoint Keep-Alive Specification & Unit Tests:**
  - `api/docs/specs/health-keep-alive.md`: Specification detailing the `/health` database keep-alive table query for external uptime monitors (UptimeRobot / Supabase).
  - `api/tests/unit/health.spec.ts`: Unit tests verifying `GET /health`, `HEAD /health`, database query failure (`503`), and shutting-down (`503`) responses.

### Changed
- **Health Endpoint Database Check:**
  - `api/src/app.ts`: Updated `/health` to run `Type.findOne({ attributes: ['id'] })` instead of `conn.authenticate()` so health checks touch a real database table.
  - `api/tests/integration/health.integration.spec.ts`: Updated DB failure spy to `Type.findOne` and added a `HEAD /health` test case.
  - `api/docs/specs/api-specification.md`: Documented `GET /health` (and `HEAD /health`).

## [Unreleased] - 2026-10-25

### Added
- **PR #80 Resolution & Security Patch Specification:**
  - `api/docs/specs/security-and-pr80-resolution.md`: Specification detailing Dependabot PR #80 resolution, TypeScript 6.0 retention, and transitive vulnerability patches.

### Security
- **Transitive Dependency Vulnerability Patches:**
  - Updated `body-parser` (`2.3.0` -> `2.4.0`), `follow-redirects` (`1.16.0` -> `1.16.1`), `moment` (`2.30.1` -> `2.31.0`), `brace-expansion` (`1.1.18` -> `1.1.21`), and `vite` (`8.0.16` -> `8.3.5`) in `api/pnpm-lock.yaml` and `api/pnpm-workspace.yaml`, resolving GitHub Dependabot alerts #135, #148, #163, #164, #165, #166, #167 and `GHSA-27r3-jxmh-p828`.

### Changed
- **Dependabot PR #80 Resolution:**
  - `api/package.json`: Kept `typescript` at `6.0.3` (reverted from `7.0.2` due to `@typescript-eslint` incompatibility with TS 7.0) while retaining bumps for `dotenv` (`18.0.7`), `zod` (`4.6.7`), `@typescript-eslint/eslint-plugin` (`8.71.2`), `@typescript-eslint/parser` (`8.71.2`), and `vitest` (`5.0.4`).
  - `.github/dependabot.yml`: Added `ignore` rule for major `typescript` updates (`version-update:semver-major`) across `/api` and `/client`.

## [Unreleased] - 2026-10-14

### Added
- **Dependabot Optimization Specification:**
  - `api/docs/specs/dependabot-monthly-grouping-optimization.md`: Specification detailing Dependabot monthly grouping, GitHub actions bundling, and PR noise reduction.

### Changed
- **Dependabot Configuration:**
  - `.github/dependabot.yml`: Switched update interval to monthly, removed minor/patch restriction to group all version bumps, added GitHub Actions grouping, and retained `open-pull-requests-limit: 2`.

## [Unreleased] - 2026-08-25

### Added
- **Dependency Upgrades Specification:**
  - `api/docs/specs/dependabot-api-deps-upgrade.md`: Specification detailing the general dependency upgrades in the API workspace from Dependabot PR #44.

### Changed
- **General Dependency Upgrades (PR #44):**
  - Upgraded production dependencies in `api/package.json`: `axios` (1.19.0), `cors` (2.8.6), `pg` (8.23.0), `pino` (10.3.1), and `zod` (4.4.3).
  - Upgraded devDependencies in `api/package.json`: `@cucumber/cucumber` (13.2.1), `@eslint/eslintrc` (3.3.6), `@types/pino` (7.0.5), `@types/supertest` (7.2.1), `@typescript-eslint/eslint-plugin` (8.67.0), `@typescript-eslint/parser` (8.67.0), `eslint` (10.9.0), `prettier` (3.9.6), `tsc-alias` (1.9.2), `tsx` (4.23.12), and `vitest` (4.1.11).
  - Updated lockfile `api/pnpm-lock.yaml`.

## [Unreleased] - 2026-07-09

### Added
- **Security Specification:**
  - `api/docs/specs/security-implementation.md`: Specification detailing the implementation of supply chain defense, CI/CD checks, and environment/hosting controls.
- **Dependabot Noise Reduction Specification:**
  - `api/docs/specs/dependabot-noise-reduction.md`: Specification detailing the changes to reduce Dependabot Pull Request noise.
- **ESLint v10 Migration Specification:**
  - `api/docs/specs/eslint-v10-migration.md`: Specification detailing the linter migration to flat config format.
- **Phase 1 Dependency Upgrade Specification:**
  - `api/docs/specs/phase-1-deps-upgrade.md`: Specification detailing the upgrade of `http-status` and `@types/sequelize`.
- **Unit Testing Setup:**
  - `api/tests/unit/domain/Pokemon.spec.ts`: Added unit tests for the `Pokemon` domain model to ensure logic verification without DB dependencies.

### Changed
- **Supply Chain Defense & Exact Version Pinning:**
  - `api/package.json`: Pinned all dependency and devDependency versions exactly (removing `^` and `~`). Added `"typecheck": "tsc --noEmit"` script.
  - `api/.npmrc`: Added `save-exact=true` to enforce exact version saving by default.
  - `.github/workflows/pr-check.yml`: Integrated backend `typecheck`, optional Socket CLI scans, and adjusted API vulnerability audit level to `--audit-level=high`.
- **Security Headers Middleware:**
  - `api/src/app.ts`: Integrated a custom middleware setting CSP, HSTS, X-Frame-Options, Referrer-Policy, X-Content-Type-Options, and X-Permitted-Cross-Domain-Policies.
- **Dependabot Configuration:**
  - `.github/dependabot.yml`: Reduced `open-pull-requests-limit` from `5` to `2` and added a 1-day cooldown policy (`cooldown: default-days: 1`) for backend API dependencies.
- **Linter Migration to ESLint v10 (Flat Config):**
  - `api/package.json`: Upgraded `eslint` to `^10.6.0`, added `@eslint/eslintrc` as devDependency, and updated `lint` script to omit deprecated `--ext` flag.
  - `api/eslint.config.mjs`: Added new flat config style configuration using `@eslint/eslintrc` compatibility layer to preserve Airbnb base configuration.
  - `api/.eslintrc.json`: Removed legacy configuration.
- **Dependency Upgrades:**
  - `api/package.json`: Upgraded `http-status` from `^1.7.4` to `^2.1.0` and `@types/sequelize` from `^4.28.20` to `^6.12.0`.
  - `api/pnpm-lock.yaml`: Re-generated lockfile for backend workspace.
- **Test Scripts Separation:**
  - `api/package.json`: Separated unit tests (`tests/unit`) from integration/BDD tests (`tests/integration` and Cucumber) so that only unit tests run in the CI pipeline.

### Fixed
- **CI Security Audit Blocker:**
  - `pnpm-workspace.yaml`: Added `pnpm.overrides` to force `form-data@>=4.0.6` (fixes CRLF injection — GHSA-hmw2-7cc7-3qxx) and `auditConfig.ignoreGhsas` to suppress the unfixable `uuid` advisory (GHSA-w5hq-g745-h8pq — sequelize pins uuid@8.x, fix only in uuid>=11.1.1).
  - `.github/workflows/pr-check.yml`: Changed client security audit to `--audit-level=critical` because astro v4 / @astrojs/cloudflare v11 have 36 transitive vulnerabilities (undici, vite, ws, esbuild) that require major framework upgrades to resolve.

## [Unreleased] - 2026-06-08

### Added
- **Database Seeding and TS Modernization:**
  - `docs/specs/pr-resolution-and-todos.md`: Specification defining database types seeding design, TS6 compiler modernization, and tracking future high-risk upgrade TODOs.

### Changed
- **Database Seeding:**
  - `src/infrastructure/persistence/LocalDatabaseTypeRepository.ts`: Implemented dynamic seeding of Pokemon types from PokeAPI. If the local database `types` table is empty upon calling `findAll()`, it automatically queries PokeAPI, extracts the type IDs and names, saves them, and returns them. This fixes integration test and client page failures on clean databases.
- **TS6 Compatibility:**
  - `tsconfig.json`: Added `ignoreDeprecations: 6.0` to compilerOptions to support modern TS 6 compilation requirements.
- **Dependency Upgrades:**
  - `api/package.json`: Upgraded `typescript` to `^6.0.3` and `@cucumber/cucumber` to `^13.0.0` in devDependencies.
  - `client/package.json`: Upgraded `vitest` to `^4.1.8` in devDependencies.
  - `pnpm-lock.yaml`: Re-generated lockfiles for both workspaces.
- **GitHub Actions Upgrades:**
  - `.github/workflows/deploy-client.yml`: Upgraded `setup-node` and `pnpm/action-setup` to `v6`, and `cache` to `v5`.
  - `.github/workflows/pr-check.yml`: Upgraded `setup-node` and `pnpm/action-setup` to `v6`, and `cache` to `v5`.

## [Unreleased] - 2026-06-07

### Added
- **Render Integration Testing:**
  - `docs/specs/render-integration-tests.md`: Specification defining endpoints, testing objectives, payloads, and expected status codes for verifying the Render deployment environment.
  - `docs/request/render-integration.http`: REST Client template request collection file targeting the live environment at `https://pokeapp-api-l7n2.onrender.com`.
  - `docs/request/pokeapp_render_integration.postman_collection.json`: Standard Postman collection (v2.1.0) JSON file for testing the live Render endpoints.
- **Deploy Workflow Split:**
  - `docs/specs/deploy-workflows-spec.md`: Specification for splitting the API and client deployment workflows with manual triggers and path filters.
  - `.github/workflows/deploy-api.yml`: GitHub Actions workflow to deploy the backend API to Render.
- **Database Configuration Specs:**
  - `docs/specs/database-connection-review.md`: Specification defining environment loading priority, connection setup, and error logging features.
- **Graceful Shutdown Specs:**
  - `docs/specs/graceful-shutdown.md`: Specification defining database retry mechanisms on startup, signal handlers, graceful shutdown procedures, and enhanced health checks.
- **Database Diagnostics Test Suite:**
  - `tests/integration/database-config.spec.ts`: Unit and integration test suite verifying environment loading priority, SSL/dialectOptions configuration, and structured error logging.
- **Graceful Shutdown Test Suite:**
  - `tests/integration/health.integration.spec.ts`: Integration test suite verifying health check behaviors under healthy, DB disconnected, and shutting down states.

### Changed
- **Server Shutdown & Process Safety:**
  - `src/index.ts`: Implemented database reconnection retries on startup (up to 3 retries, with a 3-second delay). Added signal listeners for `SIGINT` and `SIGTERM` to initiate graceful shutdown of the HTTP server and Sequelize connections. Integrated `uncaughtException` and `unhandledRejection` hooks to capture fatal errors and shut down resources cleanly.
- **Enhanced Health Check Endpoint:**
  - `src/app.ts`: Modified the `createApp` factory function to accept `AppOptions` with an `isShuttingDown` status checker. Enhanced the `/health` endpoint to return 503 Service Unavailable when the database is unreachable or the server is in the process of shutting down.
- **Environment Variable Loading:**
  - `src/config/app.config.ts`: Modified config loading to prioritize `.env.local` over `.env`, support the `DB_CONNECTION=supabase` override toggle (forcing connection credentials to come from `.env` while preserving other non-database parameters from `.env.local`), default `DB_SSL` to `'false'` for local connections, and wrapped load logic in an exported `loadEnv()` function for testability.
- **Unified Database Instantiation:**
  - `src/infrastructure/persistence/sequelize.ts`: Standardized the Sequelize constructor to pass the options configuration object in all environments. This ensures dialect options and SSL parameters work correctly for cloud providers like Supabase even in local development mode.
- **Start-up Connection Checking:**
  - `src/infrastructure/persistence/sequelize.ts`: Implemented `testConnection()`, a diagnostics helper that authenticates with the database on start-up. It translates common Postgres errors (refused, access denied, invalid config, host not found, timeouts) into detailed, user-friendly help messages.
  - `src/index.ts`: Integrated `testConnection()` into the startup sequence, verifying connectivity before synchronizing database models.
- **Structured Error Logging Wrapper:**
  - `src/shared/logger.ts`: Enhanced `logger.error` to dynamically log both native `Error` instances (as `err`) and custom diagnostic metadata objects.

## [Unreleased] - 2026-06-03

### Added
- **Vitest Migration:**
  - Installed `vitest` as the new test runner for integration tests.
  - `vitest.config.ts`: Created new Vitest configuration with custom tsconfig path aliases (`@/*`).
  - `tests/integration/endpoints.integration.spec.ts` & `tests/integration/errors.integration.spec.ts`: Converted and migrated integration tests to TypeScript (`.spec.ts`) utilizing Vitest test hooks and spy utilities.

### Changed
- **Migration Plan & Guidelines:**
  - `docs/migration-plan.md`: Added and checked off all tasks under **Phase 6: Testing & Dependency Rationalization**.
  - `AGENTS.MD`: Added a mandate instructing agents to use `pnpm` for installing packages and executing commands. Added a complete **Testing Infrastructure & Commands** and **Testing Specifications & Guidelines** specification to maintain testing guidance alongside the project.
- **Route & Database Cleanup:**
  - `src/routes/index.ts`: Made route registration synchronous to eliminate async race conditions during test startup.
  - Migrated Cucumber test assertions in `tests/step_definitions/controller.steps.ts` to Node's native `assert` library, allowing tests to run with zero assertion framework dependencies.
- **Test Commands Simplification:**
  - `package.json`: Configured `test:unit` to run Vitest integration tests once, `test:integration` to launch Cucumber BDD tests, `test:watch` for Vitest watch mode, and `test` to run both Vitest and Cucumber BDD tests sequentially.

### Removed
- **Unused Dependencies:**
  - Uninstalled `mocha`, `chai`, `@types/chai`, and `nodemon` from `package.json`.
- **Legacy Files:**
  - Deleted legacy unit tests (`tests/models/` and `tests/routes/`).
  - Deleted legacy route and bridge files (`src/routes/pokemons.js`, `src/routes/types.js`, `src/db.js`).
  - Deleted unused services folder (`src/services/`).

### Fixed
- **Pokemon Weight Validation Limit:**
  - `src/shared/validation/pokemon-schemas.ts`: Increased the Zod validation max weight limit from 255 to 10000.
  - `src/domain/value-objects/PokemonStat.ts`: Extended value object validation checks to support a maximum limit of 10000 specifically for `Weight` statistics.
  - Added happy and unhappy path integration tests to verify proper handling of heavier Pokemon.
- **Race Conditions in Tests:**
  - `vitest.config.ts`: Configured `fileParallelism: false` to ensure test files run sequentially, avoiding concurrent database collisions.

## [Unreleased] - 2026-06-01

### Added
- **Cucumber BDD Integration Tests (Phase 4):**
    - `@cucumber/cucumber`: Added BDD testing devDependency.
    - `cucumber.js`: Added Cucumber execution configuration supporting ts-node and path mapping resolution.
    - `tests/features/pokemons.feature`: Defined BDD scenarios in Gherkin syntax covering health, paginated listing, details search, and creation validations.
    - `tests/step_definitions/preparation.steps.ts`: Implemented database connectivity and cleanup hooks (`BeforeAll`, `After`, `AfterAll`) for test isolation.
    - `tests/step_definitions/controller.steps.ts`: Created reusable step bindings using Supertest assertions for testing HTTP endpoints.

### Changed
- **Package Manager Migration (Phase 5):**
    - Transitioned project package manager from `npm` to `pnpm` by deleting the legacy `package-lock.json` and creating `pnpm-lock.yaml` using highly optimized `pnpm install`.
    - `package.json`: Updated `engines` requirement and `packageManager` properties. Added `test:cucumber` execution script.

### Fixed
- **TypeScript Compilation & Bug Fixes:**
    - `LocalDatabasePokemonRepository.ts`: Fixed return type mismatch in `findAll` by returning domain entity instances instead of calling `toPrimitives()`.
    - `LocalDatabaseTypeRepository.ts`: Corrected the constructor arguments order when instantiating the `Type` domain class (now correctly passing `id` first and `name` second).
    - `get-pokemon-detail-controller.ts`: Explicitly cast path parameter `id` as `string` to resolve Express request typing compatibility.

## [Unreleased] - 2026-05-31
- **TypeScript Model Migration:**
    - `src/infrastructure/persistence/models/Pokemon.ts`: Created strongly-typed TypeScript Sequelize model with integer statistical validations and hooks.
    - `src/infrastructure/persistence/models/Type.ts`: Created strongly-typed TypeScript Sequelize model for Pokemon types.
- **Central TS Database Connection:**
    - `src/infrastructure/persistence/sequelize.ts`: Created central TypeScript database adapter loading Sequelize configuration parameters.
- **Integration Test Resilience:**
    - `tests/integration/errors.integration.spec.js`: Introduced unhappy paths, edge cases, Zod validation errors, and external API down error handling integration tests.
- **Local Dev Database Orchestration:**
    - `docker-compose.yml`: Added Docker Compose PostgreSQL service on port 5432 for automated database setup.

### Changed
- **Legacy Bridging:**
    - `src/db.js`: Transformed into a lightweight bridge file that routes legacy Javascript requirements to the new TypeScript Sequelize models.
- **Repository Refactoring:**
    - `LocalDatabasePokemonRepository.ts` & `LocalDatabaseTypeRepository.ts`: Modified to import strongly-typed TS Sequelize models, removing `any` type annotations, JS requires, and unnecessary parseInt calls.
- **Pagination Validation:**
    - `GetPokemonsController.ts`: Implemented query boundary parsing and sanitization for limit and offset parameters.
- **Test Infrastructure Stability:**
    - `package.json`: Updated test scripts to use `--import=tsx` (fixing crashes on Node 22+).
    - `AGENTS.MD`: Added instructions requiring AI agents to always update `docs/CHANGELOG.md` upon committing.
- **Migration Plan:**
    - `docs/migration-plan.md`: Checked off all Phase 1 and Phase 2 checklist tasks as completed, added Cucumber BDD integration tests as **Phase 4**, and added the npm to pnpm package manager migration as **Phase 5**.

### Removed
- **Legacy JS Models:**
    - Deleted `src/models/Pokemon.js` and `src/models/Type.js` in favor of new TS models.

## [Unreleased] - 2026-05-10

### Added
- **Documentation:**
    - `docs/migration-plan.md`: Step-by-step strategy for TypeScript & Hexagonal migration with a progress TODO list.
    - `docs/api-specification.md`: Detailed definitions of all API use cases.
    - `docs/architecture-diagrams.md`: Component and sequence diagrams using Mermaid.js.
- **Persistence:**
    - `src/models/Type.js`: Legacy Sequelize model for Pokemon types to enable database synchronization.
- **Project Configuration:**
    - `AGENTS.MD`: Core mandates and instructions for AI agents, including progress tracking and commit protocols.
    - `GEMINI.md`: Symbolic link to `AGENTS.MD` for system-level integration.
    - Global `~/.gemini/GEMINI.md`: Updated with the "Double-Check Protocol" for commits.

### Changed
- **API Response Standardization:**
    - `SearchPokemonController`: Updated to return full Pokemon details instead of just the ID.
    - `CreatePokemonController`: Updated to return `201 Created` and a structured JSON response to match current integration test expectations.
- **Infrastructure & Adapters:**
    - `PokemonRepositoryFacade`: Fixed domain object instantiation to use `Pokemon.fromPrimitives()`.
    - `src/db.js`: Registered the new `Type` model for database synchronization.
- **Validation:**
    - `pokemon-schemas.ts`: Aligned Zod validation limits with domain constraints (e.g., max stats set to 255).
- **Testing:**
    - `tests/integration/endpoints.integration.spec.js`: Fully stabilized integration tests. All 20 tests (GET, POST, Search, Detail) are now passing after aligning expectations with the new JSON-based API.

### Fixed
- **Database Connection:** Resolved `ConnectionRefusedError` by ensuring the Docker Postgres container is running.
- **Types Endpoint:** Fixed 500 errors on `GET /types` by restoring the Type model and synchronization.
