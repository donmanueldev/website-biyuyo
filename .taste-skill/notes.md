# Biyuyo landing: design notes

## Inventory (what only Biyuyo has)

1. The name: "biyuyo", Nicaraguan slang for money. The icon is a coin with a "B".
2. Two currencies at once: córdobas (C$) and dollars (US$), joined at the official BCN rate, C$36.6243.
3. Local banks with their own card designs in the app: BAC, Banpro, Lafise, BDF, Avanz, Ficohsa, Atlántida, Produzcamos.
4. Credit cards: debt, available, cut-off day, payment day.
5. Monthly payments with reminders ("Recibo de luz vence en 3 días").
6. Salaries, plans in instalments, and money others owe you (cobros).
7. Siri, Shortcuts, Quick Actions and a widget: "Registrar gasto en Biyuyo".
8. Bank statement import (Excel/CSV, BAC format).
9. Data on the iPhone and the user's own iCloud; Face ID lock; no account.
10. Made in Nicaragua by Momotombo Devs, named after the volcano over Lake Xolotlán.

## Idea

On this page, the app's own answer to "cuánto tienes de verdad" (córdobas plus dollars at the
BCN rate, minus card debt) becomes the headline itself, set by working Biyuyo controls.

Competitor test: a generic budgeting app has no BCN rate, no córdobas and no BAC card. The
sentence only works for Biyuyo.

Live thing: the hero sliders (córdobas, dollars, card debt) and the US$ switch rewrite the
headline number. Without script the headline shows the sample total.

## Argument

| Section | Claim | Proof |
| --- | --- | --- |
| Hero | Biyuyo tells you what you really have | The sentence computes it from your numbers |
| Showcase | No payment is forgotten | A bill row: reminded, paid, recorded (live) |
| Features | You can record anything in seconds | The record menu as a working command list |
| List | Built for Nicaraguan banks and both currencies | Every supported bank, currency and account type |
| How it works | Setting up takes three steps | The app screen changing with each step |
| About | Your numbers stay yours | Letter from the makers: iPhone, iCloud, Face ID |
| FAQ | Answers before downloading | Bank connection, data, rate, account, Android |
| CTA | Start with one account | The first-account sheet, already open |

## Direction

`product-performs`, seed 1447229195. Hero "Controls on the sentence" kept; the chips control
money instead of type, because the product is the money calculation. Palette kept from the app.
