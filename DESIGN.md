# Biyuyo landing: design system

The landing is one static Astro page. Its look takes the best of two references the client chose:

1. **getkesef.app**: an inset rounded hero card holding a real phone screenshot, a chapter list beside
   a sticky phone panel that swaps screens and colour as you scroll, a bento of feature tiles, a FAQ
   and a final call on a field of colour.
2. **gasti.pro**: a white pill navigation, the amount highlighted in the headline, a phone rising from
   the bottom edge of a colour field.

The footer follows **finnit.my**: a dark field with the name set at full width, the mark at its right,
a small line of links, and the maker credited under a rule.

The idea: _the app's own answer to "cuánto tienes de verdad" (córdobas plus dollars at the BCN rate,
minus card debt) becomes the headline itself._ The sliders under it are the page's live thing.

Working notes and the original direction sheet live in `.taste-skill/`.

## Pictures

- **Screenshots** of the real app, 1206×2622, in `src/assets/app/`, taken on a dedicated simulator
  loaded with sample data. Shown through `Phone.astro`, which draws the device frame once.
- **One clip**, `public/media/anotar-gasto.mp4` (17 s, 720 px wide, H.264, no audio): a gasto entered
  from + to the updated balance. It plays only while visible and shows controls instead under reduced
  motion; the poster is its first frame.
- **Share image**, `public/compartir.jpg` (1200×630): the hero field and landscape, the icon and the
  Inicio screenshot. Redo it when the hero or that screenshot changes.
- **Drawn art** in SVG: the coins (`Coin.astro`, faces B, C$ and US$), the volcano and lake landscape
  in the hero, the Face ID mark. Flat, in the palette's colours.

No stock or found photographs.

## Tokens

All tokens are declared once in `src/styles/global.css` inside `@theme`, so Tailwind exposes them as
utilities. Components use the tokens; raw values live only inside `data-ui` fragments and the bank
colours copied from the app.

### Colour

| Token                      | Value     | Use                                                      |
| -------------------------- | --------- | -------------------------------------------------------- |
| `ground`                   | `#f2f2f7` | Page background (iOS grouped background)                 |
| `surface`                  | `#ffffff` | Nav pill, slider panel, banks tile                       |
| `ink`                      | `#1d1d1f` | All running text                                         |
| `muted`                    | `#5e5e63` | Slider labels, inactive FAQ questions                    |
| `accent` / `accent-strong` | `#0066cc` | Hero field, buttons, check marks (the B in the app icon) |
| `night`                    | `#06182f` | Footer, privacy tile                                     |
| `sun`                      | `#f8d878` | Amount highlight, footer wordmark, rate tile, final call |
| `peach`, `lilac`, `sky`    | pastels   | Chapter panels and bento tiles                           |
| `positive` / `negative`    | green/red | Money in and out inside fragments                        |

### Type

Two families, loaded by the Astro fonts API (`astro.config.mjs`):

- **Fredoka** 500–700 (`--font-display`): headlines, tile titles, the footer wordmark. Its round
  terminals match the B in the app icon.
- **Figtree** 400–700 (`--font-sans`): everything else.

| Step         | Size         | Use                          |
| ------------ | ------------ | ---------------------------- |
| `text-small` | 15px         | Labels, footer links         |
| `text-body`  | 17–19px      | Running text                 |
| `text-lead`  | 20–26px      | Intro paragraphs, FAQ answer |
| tile titles  | 24–34px      | Chapter and bento titles     |
| `text-head`  | 36–72px      | Section headlines            |
| hero         | 10.4vw → 6vw | "Tienes C$X de verdad."      |
| wordmark     | 24.5cqi      | Footer "biyuyo"              |

### Shape and motion

- `--radius-panel` clamp(28px, 3.4vw, 48px) for every field and tile; buttons are full pills.
- `.reveal` rises with opacity, staggered by `--order`, only under the `.motion` class.
- The hero phone rises on load; the two coins bob slowly. The chapter stage cross-fades screens and
  tints.

## Components

| Component          | Section      | What it shows                                                                                                                       |
| ------------------ | ------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `Hero.astro`       | first screen | Blue inset card, drawn landscape, nav pill, live headline, three sliders and a US$ switch, phone on Inicio                          |
| `Chapters.astro`   | `#funciones` | Five chapters (pagos, tarjetas, gasto clip, análisis, planes); sticky tinted stage on desktop, a panel under each chapter on phones |
| `Nicaragua.astro`  | `#nicaragua` | Bento: BCN rate with coins, bank colours, cuentas and calendario screens, statement import, privacy                                 |
| `Faq.astro`        | `#preguntas` | Questions; on desktop the answer shows in a lilac panel beside them                                                                 |
| `FinalCall.astro`  | `#descargar` | Sun field, "Biyuyo llega pronto a tu iPhone.", the mailto action, two phones rising from the bottom                                 |
| `SiteFooter.astro` | footer       | Finnit layout: full-width wordmark and coin, © and links, "Hecho por" Momotombo Devs                                                |
| `SiteNav.astro`    | shared       | White nav pill, used by the hero and by the text pages                                                                              |
| `TextPage.astro`   | layout       | `/privacidad` and `/soporte`: headline, lead and titled paragraphs on `ground`, no fields of colour                                 |
| `Phone.astro`      | shared       | Device frame for a screenshot or a clip                                                                                             |
| `Coin.astro`       | shared       | Drawn coin with face B, C$ or US$                                                                                                   |

## Deliberate exceptions to the taste house rules

Kept because the client's references ask for them.

| Exception                                                  | Where                                                      |
| ---------------------------------------------------------- | ---------------------------------------------------------- |
| Floating pill navigation                                   | `SiteNav.astro`                                            |
| Uppercase tracked "Hecho por" and its rule                 | `SiteFooter.astro` (`.maker`), marked `taste-skill-ignore` |
| Fredoka and Figtree instead of the dealt Schibsted Grotesk | `astro.config.mjs`                                         |
