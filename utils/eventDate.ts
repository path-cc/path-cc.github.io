import type { BackendEvent } from '@chtc/web-components/content';

/**
 * A front-matter date as `YYYY-MM-DD`, the shape the event components parse,
 * sort and compare.
 *
 * Accepts a YAML-parsed `Date` (read in UTC) or a string whose calendar date
 * comes first, with or without zero padding and with or without a trailing
 * time or timezone: `2024-07-8`, `2025-9-16 09:00`, `2024-07-08T09:00:00-05:00`.
 * The calendar date as written is kept. Any other value is returned as a
 * trimmed string.
 */
export function toIsoDay(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  const text = String(value ?? '').trim();
  const match = /^(\d{4})-(\d{1,2})-(\d{1,2})(?=$|[\sT])/.exec(text);
  if (!match) return text;
  const [, year, month, day] = match;
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}

/** The event with its start and end dates as `YYYY-MM-DD`. */
export function withIsoDays<T extends Pick<BackendEvent, 'start_date' | 'end_date'>>(event: T): T {
  return {
    ...event,
    start_date: toIsoDay(event.start_date),
    end_date: toIsoDay(event.end_date),
  };
}
