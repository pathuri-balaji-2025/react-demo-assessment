export const VALID_DEMO_PHONE = '+254712345678';

export function normalisePhoneNumber(phoneNumber) {
  return String(phoneNumber || '').replace(/\s+/g, '').trim();
}

export function validatePhoneNumber(phoneNumber) {
  const trimmedPhone = normalisePhoneNumber(phoneNumber);

  if (!trimmedPhone) {
    return 'Phone number is required.';
  }

  if (!trimmedPhone.startsWith('+254')) {
    return 'Phone number must start with country code +254.';
  }

  if (!/^\+254\d{9}$/.test(trimmedPhone)) {
    return 'Enter a valid Kenyan phone number, for example +254712345678.';
  }

  return '';
}
