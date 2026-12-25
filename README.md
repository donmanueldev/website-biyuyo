# website-biyuyo

The landing page for Biyuyo, the iPhone app by Momotombo Devs that tells you
how much money you really have: córdobas plus dollars at the official BCN rate, minus what you owe on
cards.

Three static pages (landing, `/privacidad`, `/soporte`) built with Astro 7 and Tailwind CSS 4. No backend: the primary action is a `mailto:`
until the app is on the App Store.

## Run it

Requires Node 24 (`.nvmrc`) and pnpm 11.

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
pnpm preview    # serve dist/
```

## Check it

```bash
pnpm verify     # lint, format check, astro check, unit tests, build
```

`pnpm test` runs the unit tests for `src/lib/money.ts`, the balance math behind the hero (dollars to
córdobas at the BCN rate, card debt, formatting). The rate must match `OFFICIAL_USD_RATE_MINOR` in the
Biyuyo app.

The visual gate is the design-taste-frontend skill (installed per machine, not in this repo):

```bash
node ~/.claude/skills/design-taste-frontend/scripts/lint.mjs src
node ~/.claude/skills/design-taste-frontend/scripts/inspect.mjs http://localhost:4321
```

## Where things are

| Path                                          | What                                                               |
| --------------------------------------------- | ------------------------------------------------------------------ |
| `src/pages/index.astro`                       | The landing: section order                                         |
| `src/pages/privacidad.astro`, `soporte.astro` | Privacy policy and support, the URLs App Store Connect asks for    |
| `src/components/`                             | One component per section                                          |
| `src/lib/money.ts`                            | Balance math used by the hero sliders                              |
| `src/lib/site.ts`                             | Contact email and the primary action (swap for the App Store link) |
| `src/styles/global.css`                       | Design tokens (`@theme`) and utilities                             |
| `src/assets/app/`                             | Real app screenshots (simulator, sample data)                      |
| `public/media/`                               | Screen recording of the app and its poster                         |
| `DESIGN.md`                                   | Design system: tokens, components, deliberate exceptions, audit    |

## Pictures

Every picture on the page is Biyuyo itself: screenshots and one screen recording taken from an iOS
simulator loaded with sample Nicaraguan data (accounts, cards, December payments). The coins, the
landscape behind the hero and the Face ID mark are drawn in SVG. Retake the screenshots at 1206×2622
when the app's screens change.

## Deploy

Any static host works: build with `pnpm build`, serve `dist/`.

- Set `SITE_URL` in the host's build settings, such as `https://example.com`. Without it the pages have
  no canonical URL, share image or sitemap.
- `public/_headers` holds the security headers in the format Cloudflare and Netlify read. Another host
  needs them in its own configuration.
- The Content-Security-Policy is a `<meta>` tag Astro writes with a hash per script. A script or style
  from another origin needs a change in `astro.config.mjs`. It is off in `pnpm dev`: check it with
  `pnpm build && pnpm preview`.

## Privacy policy

`/privacidad` mirrors the policy inside the app (`src/app/settings/privacy.tsx` in the app repository).
Change both together, and the date at the bottom of the page.

## Before launch

- Point `primaryAction` in `src/lib/site.ts` at the App Store page.
- Set `SITE_URL` (see Deploy).
