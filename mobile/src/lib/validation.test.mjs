import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidDisplayName, isValidEmail, isValidEventDate, isValidGuestCount, isValidPassword, isValidPhoneNumber } from './validation.mjs';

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

test('email validation accepts normal addresses and rejects incomplete values', () => {
  assert.equal(isValidEmail('flower@example.com'), true);
  assert.equal(isValidEmail('  flower@example.com  '), true);
  assert.equal(isValidEmail('flower.example.com'), false);
  assert.equal(isValidEmail('flower@'), false);
  assert.equal(isValidEmail(''), false);
  assert.equal(isValidEmail(null), false);
});

test('password validation requires at least eight characters', () => {
  assert.equal(isValidPassword('flower123'), true);
  assert.equal(isValidPassword('1234567'), false);
  assert.equal(isValidPassword(''), false);
  assert.equal(isValidPassword(null), false);
});

test('display name validation requires at least two non-space characters', () => {
  assert.equal(isValidDisplayName('Nipuni'), true);
  assert.equal(isValidDisplayName('  N '), false);
  assert.equal(isValidDisplayName('  '), false);
  assert.equal(isValidDisplayName(null), false);
});

test('guest counts accept blank defaults and whole numbers up to 10000', () => {
  assert.equal(isValidGuestCount(''), true);
  assert.equal(isValidGuestCount('1'), true);
  assert.equal(isValidGuestCount('250'), true);
  assert.equal(isValidGuestCount('10000'), true);
  assert.equal(isValidGuestCount('10001'), false);
  assert.equal(isValidGuestCount('1.5'), false);
  assert.equal(isValidGuestCount('-1'), false);
  assert.equal(isValidGuestCount('many'), false);
});
