export type Currency = 'NIO' | 'USD';

// Must match OFFICIAL_USD_RATE_MINOR in the Biyuyo app.
const OFFICIAL_RATE_TEN_THOUSANDTHS = 366_243;

export const OFFICIAL_RATE_LABEL = 'C$36.6243';

export type Holdings = {
  readonly cordobas: number;
  readonly dollars: number;
  readonly cardDebt: number;
};

export function dollarsInCordobaCents(dollars: number): number {
  return Math.round((dollars * 100 * OFFICIAL_RATE_TEN_THOUSANDTHS) / 10_000);
}

export function realBalanceCents({ cordobas, dollars, cardDebt }: Holdings): number {
  return cordobas * 100 + dollarsInCordobaCents(dollars) - cardDebt * 100;
}

function inCurrency(cordobaCents: number, currency: Currency): number {
  return currency === 'NIO'
    ? cordobaCents
    : Math.round((cordobaCents * 10_000) / OFFICIAL_RATE_TEN_THOUSANDTHS);
}

export function formatMoney(cents: number, currency: Currency): string {
  const units = Math.round(Math.abs(cents) / 100);
  const grouped = units.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${currency === 'NIO' ? 'C$' : 'US$'}${grouped}`;
}

export type BalanceSentence = { readonly verb: 'Tienes' | 'Debes'; readonly amount: string };

export function balanceSentence(holdings: Holdings, currency: Currency): BalanceSentence {
  const cents = inCurrency(realBalanceCents(holdings), currency);
  return { verb: cents < 0 ? 'Debes' : 'Tienes', amount: formatMoney(cents, currency) };
}
