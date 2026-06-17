# Design System

## base.css

Single source of truth for visual design. Imported ONCE in `main.ts`.

### Design tokens

```css
:root {
  /* ── Typography scale ──────────────────────────────────────────────────── */
  --text-xs: 0.6875rem;   /* 11px — badges, labels */
  --text-sm: 0.8125rem;   /* 13px — controls, chips */
  --text-base: 0.875rem;  /* 14px — body, table data */

  /* ── Spacing & sizing ──────────────────────────────────────────────────── */
  --size-control: 2.5rem;  /* 40px — buttons, inputs, selects */
  --radius-sm: 0.5rem;     /* 8px  — controls, cards */

  /* ── Backgrounds ─────────────────────────────────────────────────── */
  --background: hsl(37, 10%, 8%);        /* Page background           #13120f */
  --card: hsl(37, 7%, 14%);              /* Cards, sidebar, modals    #262522 */
  --muted: hsl(37, 7%, 22%);             /* Inputs, chips, buttons    #3c3a36 */
  --muted-hover: hsl(37, 7%, 25%);       /* Muted hover state         #46433e */
  --accent: hsl(37, 5%, 19%);            /* Row hover, selection      #33312e */

  /* ── Borders ─────────────────────────────────────────────────────── */
  --border: hsl(0, 0%, 25%);

  /* ── Text ────────────────────────────────────────────────────────── */
  --foreground: hsl(0, 0%, 73%);         /* Body text                 #bababa */
  --muted-foreground: hsl(0, 0%, 58%);   /* Secondary text, labels    #949494 */

  /* ── Primary ─────────────────────────────────────────────────────── */
  --primary: hsl(209, 79%, 56%);
  --primary-hover: hsl(209, 79%, 50%);
  --primary-foreground: #fff;

  /* ── Secondary ───────────────────────────────────────────────────── */
  --secondary: hsl(88, 62%, 37%);
  --secondary-bg: hsl(88, 62%, 37%, 0.15);

  /* ── Ring ────────────────────────────────────────────────────────── */
  --ring: hsl(209, 79%, 56%, 0.4);

  /* ── Semantic ────────────────────────────────────────────────────── */
  --success: hsl(88, 62%, 37%);
  --success-bg: hsl(88, 62%, 37%, 0.12);
  --destructive: hsl(0, 60%, 50%);
  --destructive-bg: hsl(0, 60%, 50%, 0.08);

  /* ── Skeleton ────────────────────────────────────────────────────── */
  --skeleton: hsl(37, 5%, 17%);
  --skeleton-shine: hsl(37, 5%, 22%);
}
```

### CSS reset & base styles

`base.css` also provides:
- `box-sizing: border-box` reset
- Body defaults (`font-family`, `background`, `color`, `line-height`, antialiasing)
- Link styles (`color: var(--primary)`, underline on hover)
- `[role='button']` cursor
- Heading & button typography (Roboto weight 300)
- Compact headings (`h2` at 1.375rem, `hgroup` margin reset)
- Form element margin reset (zero `margin-bottom` on `button`, `input`, `select`, `label`, `fieldset`)
- `<progress>` element styling for `LoadingBar`
- `<article>` card styling for `AuthLayout`

### Typography

| Context | Font | Weight |
|---|---|---|
| Body, labels, table data | Noto Sans | 400–600 |
| Headings, buttons | Roboto | 300 |
| Section titles (`h2`) | Roboto | 300 |

Google Fonts are loaded via `<link>` in `index.html`.

### Color scheme

Dark theme only (`data-theme="dark"` on `<html>`). The palette uses warm-neutral backgrounds with a blue primary accent. Semantic colors cover success (green), destructive (red), and skeleton loading states.

### PicoCSS removal (completed)

PicoCSS v2 was fully removed. The migration was:

1. ✅ Added all needed tokens and reset styles to `base.css`
2. ✅ Removed `@picocss/pico` from `package.json`
3. ✅ Removed `import '@picocss/pico/css/pico.min.css'` from `main.ts`
4. ✅ Added minimal CSS reset (box-sizing, body margin, font-family)
5. ✅ Added base styles inherited from PicoCSS (table borders, `[role="button"]` cursor, link underline, progress styling)
6. ✅ Removed `!important` from margin reset
7. ✅ Migrated all components from PicoCSS variables to design tokens
