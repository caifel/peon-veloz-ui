# TODO

## Next TDD candidates
- [ ] `SearchInput` — extract debounce + clear() as pure functions
- [ ] `FilterChips` — disabled guard emit logic
- [ ] `SortDropdown` — onChange with disabled guard
- [ ] `DataGrid` — skeleton rendering, slot passthrough, rowClass (component mount)
- [ ] `StudentFormDrawer` — form reset on open (component mount)

## Features pending
- [x] Wire up `StudentFormDrawer` to `createStudent()` API
- [ ] Add "Editar" action — reuse `StudentFormDrawer` with pre-filled data
- [ ] Delete confirmation modal
- [ ] Notifications / toast system
- [ ] Teachers, Tournaments views

## Technical debt
- [x] Remove PicoCSS (see `docs/DESIGN_SYSTEM.md` for plan)
- [x] Fix hardcoded `#999`, `#555`, `#888` in SearchInput / SortDropdown
- [ ] Move remaining components to co-located directories when tests are added
- [x] Remove obsolete `App.spec.ts` (boilerplate test, no router/Pinia setup)
- [ ] Add e2e tests with Playwright
