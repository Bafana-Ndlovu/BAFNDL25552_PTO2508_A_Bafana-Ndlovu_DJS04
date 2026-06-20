/**
 * @file src/utils/formatDate.js
 * Tiny date-formatting helper used by PodcastPreviewCard.
 *
 * The reference design shows an absolute "day month year" date
 * (e.g. "3 November 2022") rather than a relative "2 days ago" phrase, so we
 * use `date-fns` `format` with the `d MMMM yyyy` pattern.
 */
import { format, parseISO, isValid } from "date-fns";

/**
 * Format an ISO date string as an absolute, human-readable date
 * (e.g. "3 November 2022").
 *
 * Falls back to the empty string if the input is missing or unparsable, so
 * callers can render conditionally without extra guards.
 *
 * @param {string | Date | null | undefined} value ISO 8601 string or Date.
 * @returns {string}
 */
export function formatShowDate(value) {
  // Handle null / undefined / "" up front — common when the API field is missing.
  if (!value) return "";
  // Accept a real Date too; otherwise parse the ISO string.
  const date = value instanceof Date ? value : parseISO(value);
  // `parseISO` returns an Invalid Date object on bad input rather than throwing.
  if (!isValid(date)) return "";
  // e.g. "3 November 2022" — no leading zero on the day, full month name.
  return format(date, "d MMMM yyyy");
}
