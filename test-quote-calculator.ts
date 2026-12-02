import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateQuote, QUOTE_MINIMUM_SUBTOTAL_MXN } from './src/lib/quoteCalculator.ts';

// Tier prices (USD) x FX 18: essential 1710, signature 2160, chefsTable 2610 MXN per guest.

test('Minimum per service is US$500 converted to MXN', () => {
  assert.equal(QUOTE_MINIMUM_SUBTOTAL_MXN, 9000);
  const quote = calculateQuote({ guests: 2, packageType: 'essential', location: 'pv', service: 'villa' });
  assert.equal(quote.minimumApplied, true);
  assert.equal(quote.subtotal, 9000);
  assert.ok(Math.abs(quote.total - 9000 * 1.34) < 1e-9);
});

test('Romantic Dinner for Two is exempt from the minimum', () => {
  const quote = calculateQuote({ guests: 2, packageType: 'essential', location: 'pv', service: 'romantic' });
  assert.equal(quote.minimumApplied, false);
  assert.ok(Math.abs(quote.subtotal - 2 * 1710 * 1.1) < 1e-9);
});

test('Larger groups pay tier price with location fee and multiplier', () => {
  const quote = calculateQuote({ guests: 10, packageType: 'signature', location: 'pm', service: 'wedding' });
  assert.equal(quote.minimumApplied, false);
  assert.ok(Math.abs(quote.subtotal - (10 * 2160 * 1.35 + 55)) < 1e-9);
});

test('Guests are clamped to 1..500', () => {
  assert.equal(calculateQuote({ guests: 0, packageType: 'chefsTable', location: 'pv', service: 'villa' }).guests, 1);
  assert.equal(calculateQuote({ guests: 999, packageType: 'chefsTable', location: 'pv', service: 'villa' }).guests, 500);
});
