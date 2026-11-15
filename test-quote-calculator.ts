import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateQuote } from './src/lib/quoteCalculator.ts';

test('Chef 4 You prices: premium villa in Puerto Vallarta', () => {
  const quote = calculateQuote({ guests: 4, packageType: 'premium', location: 'pv', service: 'villa' });
  assert.equal(quote.subtotal, 4600);
  assert.equal(quote.iva, 736);
  assert.equal(quote.serviceFee, 828);
  assert.ok(Math.abs(quote.total - 6164) < 1e-9);
});

test('Chef 4 You prices: location fee and service multiplier', () => {
  const quote = calculateQuote({ guests: 10, packageType: 'standard', location: 'pm', service: 'wedding' });
  assert.equal(quote.subtotal, 13150);
  assert.equal(quote.total, 17621);
});

test('AI Studio clamps guests to the original 1..500 range', () => {
  assert.equal(calculateQuote({ guests: 0, packageType: 'gold', location: 'pv', service: 'villa' }).guests, 1);
  assert.equal(calculateQuote({ guests: 999, packageType: 'gold', location: 'pv', service: 'villa' }).guests, 500);
});
