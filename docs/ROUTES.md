# Routes

```
/ (home)                    /login*                     /dashboard
│                           │                           │
├── /students               ├── /complete-profile*      │
├── /teachers               │                           │
├── /tournaments            │                           │
└── /* (404)                │                           │
                            │                           │
                     ┌──────┴──────┐              ┌─────┴─────┐
                     │  AuthLayout  │              │ DefaultLayout │
                     │ (centered)   │              │ (sidebar+main)│
                     └─────────────┘              └──────────────┘

* /login and /complete-profile use AuthLayout — all other routes use DefaultLayout.
```

### Layout selection

Routes use `meta.layout` — `App.vue` reads it and renders the correct layout dynamically:

```ts
{ path: "/students", meta: { layout: DefaultLayout } }
{ path: "/login",    meta: { layout: AuthLayout } }
```

### Navigation guard (`router.beforeEach`)

```
1. Wait for session restoration (auth.init())
2. If not authenticated → redirect to /login
3. If authenticated but needs profile → redirect to /complete-profile
4. If authenticated with complete profile and visiting /login or /complete-profile → redirect to /dashboard
```

### Eager loading

All view components are imported statically. With only 7 routes the bundle overhead is negligible, and eager loading avoids a flash of loader on every navigation that would otherwise occur with lazy chunks.
