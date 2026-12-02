# Marvyn Anthony — Portfolio 2027 (prototype)

A coded prototype of the redesigned UX / product design portfolio. The source of truth is the
**Wireframes** page of the [Portfolio-2027 Figma file](https://www.figma.com/design/uqf0DgE6vp3B30Rr0RvKkW/Portfolio-2027);
copy comes from the Figma frames and the current site, [marvynux.design](https://marvynux.design/).
Imagery is intentionally grey placeholders.

- **Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Geist + Geist Mono (`geist` package, loaded through `next/font`)
- **Deploy target:** Vercel, zero config. No secrets are committed.

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

In `next dev` the Product Design gate falls back to the password `marvyn-dev` when
`PORTFOLIO_PASSWORD` is not set. That fallback is disabled for production builds.

| Script              | What it does                    |
| ------------------- | ------------------------------- |
| `npm run dev`       | Dev server                      |
| `npm run lint`      | ESLint (Next core-web-vitals)   |
| `npm run typecheck` | `tsc --noEmit`                  |
| `npm run build`     | Production build                |
| `npm run start`     | Serve the production build      |

To try a production build locally: `PORTFOLIO_PASSWORD=anything npm run build && PORTFOLIO_PASSWORD=anything npm run start`.

## Environment variables

Documented in [`.env.example`](./.env.example). Copy it to `.env.local` for local overrides.

| Variable                | Required          | Purpose                                                                                                                                         |
| ----------------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORTFOLIO_PASSWORD`    | Yes, in production | The single password that unlocks the Product Design index and every case study. If unset in production the gate **fails closed** (nothing unlocks). |
| `NEXT_PUBLIC_SITE_URL`  | No                | Absolute site URL used for `metadataBase` (Open Graph URLs). Defaults to `http://localhost:3000`.                                                |

## Deploy on Vercel

1. Push this repo to GitHub (already at `Shmarvyn/marvyn-portfolio`).
2. In Vercel: **Add New… → Project → Import** the repo. Framework preset is detected as Next.js; keep the defaults.
3. Under **Environment Variables** add `PORTFOLIO_PASSWORD` (Production, and Preview if you want previews to be unlockable).
4. Deploy. To rotate the password later, change the variable and redeploy: every existing unlock session is invalidated automatically.

## How it is built

### Password gate

- Gated: `/product-design` and `/product-design/*` (index and all case studies). Public: Home, Graphic Design, About Me.
- `src/proxy.ts` (Next 16's name for middleware) redirects any gated URL to `/unlock?next=<requested url>` until the session cookie is valid.
- `/unlock` is the Password Entry page: *"Please reach out for the password."*, a password field with Show/Hide, **Unlock selected work**, and an error state (red outline, inline message, focus stays in the field).
- `POST /api/unlock` (`src/app/api/unlock/route.ts`) checks the password and sets an **httpOnly, SameSite=Lax, Secure (in production) session cookie**; it has no expiry, so it ends when the browser closes. After unlocking, the visitor lands on the originally requested URL.
- The cookie never contains the password. It holds an HMAC keyed by the password, so changing `PORTFOLIO_PASSWORD` invalidates all sessions. Password comparison hashes both sides first, and wrong guesses are delayed ~400 ms.
- The form works without JavaScript too (plain form POST, 303 redirect, error state via `?error=1`). Gated pages are `noindex`.

### Theme (Light / Dark)

- Semantic tokens in `src/app/globals.css` mirror the Figma **WF Tokens** (`bg/page`, `bg/subtle`, `bg/muted`, `surface/placeholder`, `border/default`, `text/*`, `footer/*`) for both modes. Footer stays dark in light mode.
- A tiny inline script in `<head>` sets `html[data-theme]` **before first paint**: stored choice (`localStorage.theme`) wins, otherwise the system `prefers-color-scheme`, which it keeps following live until the visitor picks one.
- The nav toggle (and the one in the mobile menu) overrides and persists. The footer has the proposed **Use system setting** link that clears the stored choice.

### Nav

- Wordmark + Product Design, Graphic Design, About Me + theme toggle. Transparent over the Home hero, solid (page background, 1 px border, 160 ms fade) once the hero scrolls out of view. Inner pages are solid from the start.
- **View Selected Work** appears in the nav only in the solid state on Home. The hero has its own CTA. Mobile: hamburger, full-screen menu (focus moves into it, Esc closes, page is `inert` and scroll-locked while open), no CTA, theme toggle at the bottom.

### Hero dot field

`src/components/DotField.tsx`: a canvas lattice (64 px pitch, 3 px dots at 20 % opacity) behind the headline, aligned to the page margins.

- **Pointer:** dots within 240 px of the cursor brighten to 100 %, grow to ~12 px and are pushed outward by up to 26 px. 200 ms ease-in, 400 ms ease-out.
- **Touch:** no hover; a slow 12 s ambient wave drifts across the lattice. Touch or drag reveals the field under the finger (120 px radius) and fades 600 ms after release.
- **`prefers-reduced-motion`:** static lattice, no reaction, no drift.
- Performance: `requestAnimationFrame` only while something is animating (the loop stops when settled), `devicePixelRatio` aware (capped at 2), paused offscreen via `IntersectionObserver` and when the tab is hidden. The canvas is `aria-hidden` and `pointer-events: none`; pointer input is read passively from `window`.

### Layout

12-column grid via the `.grid-12` / `.page-x` helpers: 80 px margins and 24 px gutters at 1440 (easing down to 32 px / 16 px by 768), 4 columns with 20 px margins and 16 px gutters below 768. Type styles (`.t-display`, `.t-h1`…) are the Figma text styles; sizes above 768 scale fluidly up to the Figma values.

## Project structure

```
src/
  app/
    page.tsx                  Home (hero, intro, stats)
    unlock/                   Password Entry
    api/unlock/route.ts       Sets the session cookie
    product-design/           Gated index + [slug] case study template
    graphic-design/           Masonry gallery + lightbox
    about/                    Bio, stats, experience, education, tools
  components/                 Nav, Hero, DotField, Footer, ThemeToggle, cards, gallery…
  lib/content.ts              All copy and project data
  lib/auth.ts                 Gate helpers (Web Crypto, edge-safe)
  proxy.ts                    Gate redirect
```

## Known placeholders

- All imagery (project covers, case study visuals, gallery, portrait) is a grey placeholder.
- Only **Nike Development Hub** has full sample case study copy (from the Figma template). The other six use the same template with their own title, tags, role and timeline plus “Placeholder:” body text.
- “Download résumé” on About Me is disabled until a file exists.
- The prototype-only dashed layers in the Figma file (start-here note, scroll demo chip, hotspot rectangles) are test aids and are intentionally not built.
