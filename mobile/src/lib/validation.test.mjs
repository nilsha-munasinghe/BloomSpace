import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidEventDate, isValidPhoneNumber } from './validation.mjs';

test('phone numbers accept 7 to 15 digits, including formatted numbers', () => {
  assert.equal(isValidPhoneNumber('077 123 4567'), true);
  assert.equal(isValidPhoneNumber('+94 (77) 123-4567'), true);
  assert.equal(isValidPhoneNumber('1234567'), true);
  assert.equal(isValidPhoneNumber('123456'), false);
  assert.equal(isValidPhoneNumber('1234567890123456'), false);
  assert.equal(isValidPhoneNumber('letters only'), false);
  assert.equal(isValidPhoneNumber(null), false);
});

test('event dates accept real calendar dates in YYYY-MM-DD format', () => {
  assert.equal(isValidEventDate('2026-12-14'), true);
  assert.equal(isValidEventDate('2024-02-29'), true);
  assert.equal(isValidEventDate('2025-02-29'), false);
  assert.equal(isValidEventDate('2026-04-31'), false);
  assert.equal(isValidEventDate('2026-13-01'), false);
  assert.equal(isValidEventDate('14-12-2026'), false);
  assert.equal(isValidEventDate(''), false);
  assert.equal(isValidEventDate(null), false);
});
