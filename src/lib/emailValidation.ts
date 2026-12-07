const BLOCKED_FAKE_LOCALS = new Set([
  'test',
  'testing',
  'fake',
  'fakemail',
  'example',
  'sample',
  'demo',
  'admin',
  'user',
  'null',
  'none',
  'asdf',
  'qwerty',
  '123456',
  '1234567',
  '12345678',
  '123456789',
  'abcdef',
]);

/**
 * Validates that an email is a realistic, properly formatted Gmail address
 * following Google's local-part rules (6-30 chars, alphanumeric + dots, no consecutive dots)
 * and rejecting obvious placeholder/fake addresses.
 */
export function validateGmailAddress(rawEmail: string): string | null {
  const email = rawEmail.trim().toLowerCase();
  if (!email) {
    return 'Please enter your Gmail address.';
  }

  const parts = email.split('@');
  if (parts.length !== 2 || parts[1] !== 'gmail.com') {
    return 'Please enter a valid @gmail.com address.';
  }

  const local = parts[0];
  if (local.length < 6 || local.length > 30) {
    return 'Gmail username must be between 6 and 30 characters.';
  }

  if (!/^[a-z0-9]+(?:\.[a-z0-9]+)*$/.test(local)) {
    return 'Gmail username can only contain letters, numbers, and single periods.';
  }

  const stripped = local.replace(/\./g, '');
  if (BLOCKED_FAKE_LOCALS.has(local) || BLOCKED_FAKE_LOCALS.has(stripped)) {
    return 'Please enter your real Gmail address, not a placeholder.';
  }

  if (/^(.)\1+$/.test(stripped)) {
    return 'Please enter a valid personal Gmail address.';
  }

  return null;
}
