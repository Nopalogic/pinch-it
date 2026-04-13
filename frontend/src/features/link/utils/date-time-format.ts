/**
 * Formats an ISO date string into a human-readable locale string.
 *
 * @example dateTimeFormat("2024-01-15T10:30:00Z") → "January 15, 2024, 10:30 AM"
 */
export const dateTimeFormat = (date: string): string =>
  new Intl.DateTimeFormat("en-ID", {
    month: "long",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(date));
