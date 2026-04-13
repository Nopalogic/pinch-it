import { randomBytes } from 'node:crypto';

/**
 * Generates a URL-safe short code of given length.
 * Uses crypto-random bytes for unpredictability.
 */
export function generateShortCode(length = 6): string {
  // Over-generate and trim so every character is URL-safe base64
  return randomBytes(Math.ceil(length * 0.75))
    .toString('base64url')
    .substring(0, length);
}

/**
 * Validates that a custom alias contains only URL-safe characters.
 */
export function isValidAlias(alias: string): boolean {
  return /^[a-zA-Z0-9_-]{3,32}$/.test(alias);
}
