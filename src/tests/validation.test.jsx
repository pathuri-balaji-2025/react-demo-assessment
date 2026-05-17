import { describe, expect, it } from 'vitest';
import { normalisePhoneNumber, validatePhoneNumber } from '../utils/validation.js';

describe('phone number utilities', () => {
  it('returns an error when phone number is empty', () => {
    expect(validatePhoneNumber('')).toBe('Phone number is required.');
  });

  it('returns an error when phone number does not start with +254', () => {
    expect(validatePhoneNumber('+15551234567')).toBe('Phone number must start with country code +254.');
  });

  it('returns an error when the +254 number has the wrong length', () => {
    expect(validatePhoneNumber('+25471234')).toBe('Enter a valid Kenyan phone number, for example +254712345678.');
  });

  it('normalises spaces before validating the phone number', () => {
    expect(normalisePhoneNumber(' +254 712 345 678 ')).toBe('+254712345678');
    expect(validatePhoneNumber(' +254 712 345 678 ')).toBe('');
  });
});
