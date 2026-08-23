// Pure validation functions. Each returns `null` when the value is valid,
// or a short user-facing error string when it isn't. No side effects, no React.

const NAME_RE = /^[a-zA-ZÀ-ÖØ-öø-ÿ' -]{2,50}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_RE = /^\+?1?\D*(\d\D*){10}$/;
const CA_POSTAL_RE = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/;
const LICENSE_RE = /^[a-zA-Z0-9 -]{4,20}$/;

export function validateName(value, label = "This field") {
  const v = (value ?? "").trim();
  if (!v) return `${label} is required.`;
  if (!NAME_RE.test(v)) return `${label} should only contain letters, spaces, and hyphens.`;
  return null;
}

export function validateEmail(value) {
  const v = (value ?? "").trim();
  if (!v) return "Email is required.";
  if (!EMAIL_RE.test(v)) return "Enter a valid email address.";
  return null;
}

export function validatePhone(value) {
  const v = (value ?? "").trim();
  if (!v) return "Phone number is required.";
  if (!PHONE_DIGITS_RE.test(v)) return "Enter a valid 10-digit phone number.";
  return null;
}

export function validateRequired(value, label = "This field") {
  const v = (value ?? "").trim();
  if (!v) return `${label} is required.`;
  return null;
}

export function validateAddressLine(value, label = "This field") {
  const v = (value ?? "").trim();
  if (!v) return `${label} is required.`;
  if (v.length < 5) return `${label} looks too short — enter a full address.`;
  return null;
}

export function validateCity(value, label = "City") {
  const v = (value ?? "").trim();
  if (!v) return `${label} is required.`;
  if (!/^[a-zA-ZÀ-ÖØ-öø-ÿ' -]{2,50}$/.test(v)) return `${label} should only contain letters.`;
  return null;
}

export function validatePostalCode(value) {
  const v = (value ?? "").trim();
  if (!v) return null;
  if (!CA_POSTAL_RE.test(v)) return "Enter a valid postal code, e.g. V9R 1A1.";
  return null;
}

export function validateSelect(value, label = "This field") {
  if (!value || value === "") return `Please select a ${label.toLowerCase()}.`;
  return null;
}

export function validateLicenseNumber(value) {
  const v = (value ?? "").trim();
  if (!v) return "Driver's licence number is required.";
  if (!LICENSE_RE.test(v)) return "Enter a valid licence number.";
  return null;
}

export function validateMinOrder(value) {
  if (value === "" || value === null || value === undefined) return null;
  const n = Number(value);
  if (Number.isNaN(n) || n <= 0) return "Minimum order must be a positive number.";
  return null;
}

export function validateDaysSelected(days) {
  if (!Array.isArray(days) || days.length === 0) return "Select at least one available day.";
  return null;
}

export function runValidators(form, rules) {
  const errors = {};
  for (const [field, rule] of Object.entries(rules)) {
    const error = rule(form[field]);
    if (error) errors[field] = error;
  }
  return errors;
}
