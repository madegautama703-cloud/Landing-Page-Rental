import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateRental, FLEET, DELIVERY_ZONES, SURF_RACK_DAILY_RATE } from '../lib/rental-data.ts';

const bike = FLEET[0];
const zone = DELIVERY_ZONES.find(z => z.fee > 0);

test('daily rate applies through day six', () => {
  assert.equal(calculateRental(bike, 6, zone, false).grandTotal, bike.dailyRate * 6 + zone.fee);
});

test('weekly rate starts on day seven and delivery is billed once', () => {
  const quote = calculateRental(bike, 7, zone, true);
  assert.equal(quote.grandTotal, (bike.weeklyRate + SURF_RACK_DAILY_RATE) * 7 + zone.fee);
});
