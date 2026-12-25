# AGENTS.md

Landing page for the Biyuyo iPhone app. Astro 7, Tailwind CSS 4, TypeScript (strictest), pnpm. Three
static pages, no backend.

## Commands

- `pnpm dev`: dev server on 4321. If one is already running, use it; do not start a second one.
- `pnpm verify`: lint, format check, `astro check`, unit tests, build. Run it before every commit.
- `pnpm test`: unit tests for `src/lib/money.ts`.

## Rules

- Copy on the page is Spanish (Nicaragua, `es-NI`, "tú"). Code, comments, docs and commits are English.
- Read `DESIGN.md` before changing anything visual. Use the tokens in `src/styles/global.css`; raw
  values belong only inside interface fragments marked `data-ui`.
- Every headline fits in two lines at 1440, 768 and 390 px.
- `src/lib/money.ts` must use the same official rate as the Biyuyo app (`OFFICIAL_USD_RATE_MINOR`).
  Change both together, and keep its tests passing.
- Never invent proof: no testimonials, ratings, download counts or press.
- Pictures are the app's own: real screenshots in `src/assets/app/` and clips in `public/media/`,
  captured from a simulator with sample data. Everything else (coins, landscape, Face ID mark) is
  drawn in code. No stock or found photographs.
- Show a screenshot through `Phone.astro` (pass `clip` for a video) so every device frame matches.
- Content must stay visible without JavaScript and with reduced motion: entrances only run under the
  `.motion` class set in `BaseLayout.astro`.
- A line that must keep a pattern the taste lint flags carries `taste-skill-ignore` on that same line.
