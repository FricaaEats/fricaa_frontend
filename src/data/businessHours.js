// Fricaa Foods — business hours config
// 0 = Sunday ... 6 = Saturday. Times are 24hr, in the local browser's timezone.
// To close a day entirely, set open/close to null.
export const BUSINESS_HOURS = {
  0: { open: 9, close: 20 }, // Sunday    12pm–8pm
  1: { open: 9, close: null }, // Monday  closed
  2: { open: 9, close: 20 }, // Tuesday   11am–8pm
  3: { open: 9, close: 20 }, // Wednesday
  4: { open: 9, close: 20 }, // Thursday
  5: { open: 9, close: 20 }, // Friday    11am–9pm
  6: { open: 9, close: 23 }, // Saturday  12pm–9pm
};

// Manual override — set to true to force "closed" regardless of the
// schedule above (e.g. sick day, sold out, holiday). Set back to false
// when you reopen. This takes priority over BUSINESS_HOURS.
export const FORCE_CLOSED = false;

// Optional message shown only when FORCE_CLOSED is true. Leave null to
// fall back to the normal "back at X" message.
export const FORCE_CLOSED_MESSAGE = null;
// e.g. "We're taking a short break — back Thursday!"