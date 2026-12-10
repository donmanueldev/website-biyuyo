import { describe, expect, it } from 'vitest';

import { balanceSentence, formatMoney, realBalanceCents } from './money';

const sample = { cordobas: 30_000, dollars: 800, cardDebt: 12_500 };

describe('realBalanceCents', () => {
  it('joins dollars at the official BCN rate and subtracts card debt', () => {
    expect(realBalanceCents(sample)).toBe(4_679_944);
  });
});

describe('balanceSentence', () => {
  it('states what is left in córdobas', () => {
    expect(balanceSentence(sample, 'NIO')).toEqual({ verb: 'Tienes', amount: 'C$46,799' });
  });

  it('states the same total in dollars', () => {
    expect(balanceSentence(sample, 'USD')).toEqual({ verb: 'Tienes', amount: 'US$1,278' });
  });

  it('says you owe when card debt is larger than your cash', () => {
    expect(balanceSentence({ cordobas: 0, dollars: 0, cardDebt: 5_000 }, 'NIO')).toEqual({
      verb: 'Debes',
      amount: 'C$5,000',
    });
  });
});

describe('formatMoney', () => {
  it('groups thousands with commas and rounds to whole units', () => {
    expect(formatMoney(12_345_678_50, 'NIO')).toBe('C$12,345,679');
  });
});
