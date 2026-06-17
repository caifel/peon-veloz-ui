# ALP UI — Architecture

## Directory structure

```
src/
├── api/
│   ├── client.ts           # Axios instance, CSRF, interceptors, ApiError
│   ├── generated/
│   │   └── schema.ts       # Auto-generated OpenAPI types (openapi-typescript)
│   └── services/
│       ├── types.ts         # PaginatedResponse<T>, DeletedResponse
│       ├── auth.ts          # Lichess OAuth, logout, CSRF, fetchUser, completeProfile
│       ├── students.ts      # CRUD + list Student endpoints + DTO types
│       ├── teachers.ts      # CRUD + list Teacher endpoints + DTO types
│       └── …                # One file per entity
│
├── components/
│   ├── DataGrid.vue         # Generic table with slots, skeleton, sticky header
│   ├── Drawer/              # Drawer + Drawer.test.ts (co-located)
│   ├── ErrorAlert.vue       # Error banner with retry
│   ├── FilterChips.vue      # Pill toggle buttons
│   ├── LoadingBar.vue       # Indeterminate progress bar
│   ├── NewItemButton.vue    # Pill (desktop) / FAB (mobile)
│   ├── Pagination/          # Pagination + pagination.ts + pagination.test.ts
│   ├── SearchInput.vue      # Debounced search field
│   ├── SortDropdown.vue     # Pill-styled <select>
│   └── students/
│       └── StudentFormDrawer.vue  # Feature component for student creation
│
├── composables/
│   └── useApi.ts            # SWR wrapper (isLoading / isRefetching)
│
├── layouts/
│   ├── AuthLayout.vue       # Centered card for login + complete-profile
│   └── DefaultLayout.vue    # Sidebar + main content grid
│
├── mappers/
│   ├── students.ts          # StudentListItem → StudentViewItem
│   ├── utils.ts             # Shared helpers (e.g. whatsappUrl)
│   └── …                    # One mapper per entity
│
├── router/
│   └── index.ts             # Routes, navigation guard, layout meta
│
├── stores/
│   └── auth.ts              # Pinia store: session, Lichess OAuth, logout, CSRF init
│
├── styles/
│   └── base.css             # Design tokens & base reset
│
└── views/
    ├── StudentsView.vue      # Student list (reference implementation)
    ├── LoginView.vue         # Lichess OAuth entry point
    ├── CompleteProfileView.vue # Profile completion after first Lichess login
    └── …                     # Other views
```

## Data flow (using StudentsView as example)

```
                      ┌─────────────────────────────────────┐
                      │           StudentsView.vue           │
                      │                                     │
  User clicks ──────► │  activeFilter / sortBy / searchQuery │
  filter/sort/page    │         page                        │
                      │                                     │
                      │  buildParams() ──► GetStudentsParams │
                      │         │                           │
                      │         ▼                           │
                      │  useApi(() =>                        │
                      │    studentsService.getStudents(p)    │
                      │      .then(r => {                    │
                      │        paginationMeta = r.meta       │
                      │        return r.data.map(            │
                      │          mapStudentListItem           │
                      │        )                             │
                      │      })                              │
                      │  )                                   │
                      │         │                           │
                      │         ▼                           │
                      └───── students (ref<StudentViewItem[]>)│
                             isLoading / isRefetching        │
                             error                           │
                                                             │
  API layer:                                                 │
    studentsService.getStudents(params)                      │
      → http.get('/students', { params })    ← Axios         │
      → response.data                       ← PaginatedResp  │
                                                             │
  Mapper:                                                    │
    mapStudentListItem(item: StudentListItem): StudentViewItem│
      → fullName = firstName + lastName                      │
      → phoneLink = whatsappUrl(phone)                       │
      → age = birthDateToAge(userBirthDate)                  │
      → activeLabel = isActive ? 'Sí' : 'No'                │
```

## Key concepts

### Session & CSRF

- Session cookie: `withCredentials: true` on Axios sends/receives the session cookie automatically
- CSRF token: fetched from `GET /auth/csrf-token` on app init and after login. Stored in-memory (not localStorage — prevents XSS exfiltration). Attached as `X-CSRF-Token` header on POST/PUT/PATCH/DELETE requests
- CSRF token lives in `api/client.ts` module scope, accessed via `setCsrfToken()` / `getCsrfToken()`

### Auth flow

1. `main.ts` calls `auth.init()` (pre-warming optimization)
2. Router guard calls `auth.init()` on first navigation (safety net)
3. `init()` tries `GET /auth/me` → if session cookie exists, user is restored
4. On success, fetches CSRF token
5. Login: user clicks "Continuar con Lichess" → redirects to `GET /auth/lichess` (backend OAuth flow) → on callback, session cookie is set and user is redirected back to the SPA
6. After Lichess login, if the user has no `firstName` or `lastName`, `auth.needsProfile` is `true` and the router guard redirects to `/complete-profile`
7. Complete profile: `POST /auth/complete-profile` → refreshes user → redirects to `/dashboard`
8. Logout: `POST /auth/logout` → clear user + CSRF
9. bfcache: `pageshow` listener re-initializes auth when the browser restores a cached page (e.g. after returning from Lichess OAuth)

### Mappers

- DTO (Data Transfer Object): shape from the API (e.g. `StudentListItem` with `userFirstName`)
- ViewItem: shape for the UI (e.g. `StudentViewItem` with `fullName`)
- Mapper functions transform: `DTO → ViewItem`
- Keeps API types and UI types decoupled

### SWR (Stale-While-Revalidate)

`useApi()` composable:
- First call: `isLoading = true` → skeleton shown
- Subsequent calls: `isRefetching = true` → thin progress bar, data stays visible
- `isBusy = computed(() => isLoading || isRefetching)` → disables filter/sort controls
