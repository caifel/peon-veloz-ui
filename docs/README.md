# ALP UI

## Quick Start

```bash
npm install
npm run dev          # Vite dev server
npm run test:unit    # Vitest
npm run type-check   # vue-tsc
```

## Toolchain

| Tool | Purpose |
|---|---|
| [Vue 3 (beta)](https://vuejs.org/) | UI framework (Composition API + `<script setup>`) |
| [Vite 8](https://vitejs.dev/) | Build tool & dev server |
| [Pinia 3](https://pinia.vuejs.org/) | State management (auth store) |
| [Vue Router 5](https://router.vuejs.org/) | Routing + navigation guards |
| [Axios](https://axios-http.com/) | HTTP client (session cookies, CSRF) |
| [Vitest 4](https://vitest.dev/) | Test runner (jsdom environment) |
| [@vue/test-utils](https://test-utils.vuejs.org/) | Component mounting for tests |
| [oxlint](https://oxc.rs/) / [oxfmt](https://oxc.rs/) | Linting & formatting |
| [openapi-typescript](https://openapi-ts.dev/) | Generate types from OpenAPI schema |
| [TypeScript 6](https://www.typescriptlang.org/) | Type checking |

## Documentation

| Doc | Contents |
|---|---|
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Directory structure, data flow, session/CSRF, mappers, SWR |
| [`ROUTES.md`](ROUTES.md) | Route diagram, layout system, auth guard |
| [`COMPONENTS.md`](COMPONENTS.md) | Component catalog, TDD status, test roadmap |
| [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) | base.css tokens, typography, color scheme |
| [`TODO.md`](TODO.md) | Pending tasks, technical debt |

## Architecture at a glance

```
main.ts → base.css (design tokens + reset)
        → Pinia   → auth store (session init)
        → Router  → layout (meta.layout) → guards

Views use:
  useApi()          → SWR fetching (isLoading / isRefetching)
  API services      → typed HTTP calls (axios client)
  Mappers           → DTO → ViewItem transformation
  Generic components → reused across views
  Feature components → specific to one entity
```
