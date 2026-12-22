# Project Guidelines

## Tech Stack
- **Framework**: Next.js 16 (App Router, `src/` directory, `@/*` import alias)
- **UI**: React 19, TypeScript (strict), Tailwind CSS v4

## Design System

### Colors
- **Background**: `#FAFAFA` (`--background` / `bg-background`)
- **Text / Foreground**: `#202020` (`--foreground` / `text-foreground`)
- Keep the light `#FAFAFA` surface and `#202020` text consistent across all pages and components; do not add automatic dark-mode color overrides unless explicitly requested.

### Typography
- **Body / Copy Font (`font-sans`)**: `Neue Haas Grotesk Text` (`"Neue Haas Grotesk Text Pro"`, `"Neue Haas Grotesk Text"`, `"neue-haas-grotesk-text"`, `"Neue Haas Grotesk"`, with `"Helvetica Neue", Helvetica, Arial, sans-serif` fallback).
- **Display Font (`font-display`)**: `Neue Haas Grotesk Display` (`"Neue Haas Grotesk Display Pro"`, `"Neue Haas Grotesk Display"`, `"neue-haas-grotesk-display"`, `"Neue Haas Grotesk"`, with `"Helvetica Neue", Helvetica, Arial, sans-serif` fallback).
- Wire any self-hosted `.woff2` files (via `next/font/local`) or Adobe Fonts kit to `--font-neue-haas-grotesk` (Text) and `--font-neue-haas-grotesk-display` (Display) so `--font-sans` and `--font-display` update globally.
- Use `rem` (or fluid `clamp()` with `rem` bounds, keeping max `<= 2.5x` min) for font sizes, unitless `line-height`, `text-wrap: balance` on headings, and `text-wrap: pretty` on body copy.

### Site-Wide Layout Margin & Grid
- **Outer Margin**: Maintain an `8px` outer margin on all four sides (top, right, bottom, left) across the entire site on both mobile and desktop. Enforced at the root `<body>` via `p-[8px]` with `box-sizing: border-box` and `min-h-dvh` so the perimeter stays exact without creating horizontal or vertical scroll overflow.
- **12-Column Grid**: Use a 12-column CSS Grid layout with an `8px` gutter (`grid grid-cols-12 gap-[8px]` or the `.site-grid` utility in `src/app/globals.css`).
- **Responsive Column Spans**: Span columns responsively across mobile and desktop (for example, `col-span-12 md:col-span-6` or `col-span-6 lg:col-span-4`) while keeping the `8px` gutter consistent across breakpoints.

### Responsive Design (Desktop & Mobile)
- Build mobile-first using Tailwind responsive breakpoints (`sm`, `md`, `lg`, `xl`, `2xl`) and CSS `@container` queries for component-level adaptation.
- Use dynamic viewport units (`dvh`, `dvw` / `min-h-dvh`) rather than raw `vh`/`vw` so mobile browser chrome does not cause layout jumps.
- Prevent horizontal overflow down to `320px` viewport width, keep interactive touch targets comfortable on mobile, and scale cleanly to desktop layouts.
- Reserve media dimensions with `aspect-ratio` (or explicit `width`/`height`) to prevent Cumulative Layout Shift (CLS).

## Commands
- `npm run dev` — start the development server
- `npm run build` — run production build and TypeScript checks
- `npm run lint` — run ESLint

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
