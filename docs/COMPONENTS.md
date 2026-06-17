# Components

| Component | Type | TDD | Worth testing? | Why |
|---|---|---|---|---|
| `DataGrid` | Generic | ❌ | Yes | Skeleton rows, slot passthrough, rowClass logic |
| `Drawer` | Generic | ✅ 11 | Done | Lifecycle, scroll lock, Escape, backdrop |
| `ErrorAlert` | Generic | ❌ | No | Pure presentational, no logic |
| `FilterChips` | Generic | ❌ | Yes | v-model + disabled guard emit logic |
| `LoadingBar` | Generic | ❌ | No | Pure presentational |
| `NewItemButton` | Generic | ❌ | No | Pure presentational, no logic |
| `Pagination` | Generic | ✅ 6 | Done | `pageNumbers()` pure function |
| `SearchInput` | Generic | ❌ | Yes | Debounce timer + clear() cancel logic |
| `SortDropdown` | Generic | ❌ | Yes | onChange with disabled guard |
| `StudentFormDrawer` | Feature | ❌ | Yes | Form reset on open, API submit, error handling |

### TDD criteria

| Test it | Don't test it |
|---|---|
| Has logic (conditions, timers, state machines) | Pure HTML + CSS rendering |
| Emits events conditionally (e.g. disabled guard) | Just passes props to DOM |
| Manages side effects (body scroll, listeners) | One-line click handler |
| Pure functions (transformations, algorithms) | |

### Co-located tests

```
components/Pagination/
  Pagination.vue
  pagination.ts        ← pure logic
  pagination.test.ts

components/Drawer/
  Drawer.vue
  Drawer.test.ts       ← component mount
```

### TDD roadmap

**Next — pure logic:**
- `SearchInput` — extract debounce + clear()
- `FilterChips` — disabled guard emit logic
- `SortDropdown` — disabled guard onChange

**Later — component mount:**
- `DataGrid` — skeleton rendering, slot passthrough, rowClass
- `StudentFormDrawer` — form reset on open

**Not planned:**
- `ErrorAlert`, `LoadingBar`, `NewItemButton` — no testable logic
