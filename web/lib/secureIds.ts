/**
 * Creates collision-resistant identifiers using cryptographically secure randomness.
 * Deliberately fails closed if the runtime does not provide a secure random source.
 */
export function createSecureId(prefix: string): string {
  if (!/^[a-z][a-z0-9_-]{0,15}$/i.test(prefix)) {
    throw new TypeError('Identifier prefix must be a short alphanumeric label.');
  }

  const cryptoApi = globalThis.crypto;
  if (typeof cryptoApi?.randomUUID === 'function') {
    return `${prefix}_${cryptoApi.randomUUID()}`;
  }

  if (typeof cryptoApi?.getRandomValues !== 'function') {
    throw new Error('Cryptographically secure random number generation is unavailable.');
  }

  const bytes = cryptoApi.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  const uuid = `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  return `${prefix}_${uuid}`;
}
