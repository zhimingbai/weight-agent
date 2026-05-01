# AGENTS.md

## Stack

- Vue 3 + TypeScript
- Vite 8
- pnpm (required — do not use npm/yarn)
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Pinia (store with localStorage persistence)
- Vue Router 4 (History mode)
- ECharts + vue-echarts
- oxlint (lint) + oxfmt (format) — oxc toolchain
- vite-plugin-vue-devtools

## Commands

```bash
pnpm dev        # start dev server
pnpm build      # vue-tsc typecheck + vite build
pnpm preview    # preview production build
pnpm lint       # oxlint (0 warnings/errors required)
pnpm fmt        # oxfmt formatting check
pnpm fmt:fix    # oxfmt auto-fix formatting
pnpm typecheck  # vue-tsc typecheck only
pnpm check      # typecheck + lint (pre-build verification)
```

## Architecture

- `src/types/index.ts` — `WeightRecord`, `Goals` interfaces
- `src/stores/weight.ts` — Pinia store, all app state, localStorage sync via watchers
- `src/router/index.ts` — 3 routes (`/`, `/history`, `/settings`) with lazy-loaded views
- `src/components/` — `StatCard`, `WeightChart` (ECharts), `RecordForm`
- `src/views/` — `Home`, `History`, `Settings`

## Conventions

- Blue (`primary-*`) is the sole theme color (defined in `@theme` block in `style.css`)
- Tailwind v4 uses `@import "tailwindcss"` and `@theme`, not `tailwind.config.js`
- Mobile: bottom tab bar (`md:hidden`). Desktop: top header nav (`hidden md:flex`)
- All data persisted to localStorage via Pinia store watchers — no backend
- oxlint config: `.oxlintrc.json` (typescript + vue plugins)
- oxfmt: no config file (uses defaults); run `pnpm fmt:fix` before commit
