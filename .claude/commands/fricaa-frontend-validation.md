# Fricaa Foods — Form Validation Prompt for Claude Code

> Paste this entire document into Claude Code at the start of a session on `fricaa_frontend/`.
> This doc is written from the project's planning docs (`CLAUDE.md`, the cook/driver/checkout
> prompt docs), not a live read of the repo — before editing each file, open it and confirm it
> still matches what's described here (field names, current `Field.jsx` shape, etc.). Where the
> real file differs, follow the same pattern shown but adapt to what's actually there rather than
> overwriting blindly.

Do not install any new libraries — plain JS/regex validation only, no `zod`, `yup`, `react-hook-form`.
Do not change brand tokens, Tailwind classes, or button/`.btn` styling.
Import from `"react-router"` not `"react-router-dom"`. Run `npm run lint` after changes.

---

## What this does

Right now every form in `fricaa_frontend` (Become a Cook, Become a Driver, Checkout) either has
no validation at all, or relies only on the HTML `required` attribute — which blocks empty fields
but not garbage input (a phone number of `"asdf"`, a one-letter name, an email with no `@`, a
non-Canadian-shaped postal code). This session adds real field-level validation, shown as inline
error text under each field, consistent across all three forms.

**Validation rules being added:**

| Field type | Rule |
|---|---|
| Name (first/last) | Required, 2–50 chars, letters (incl. accented), spaces, hyphens, apostrophes only |
| Email | Required, standard email shape |
| Phone | Required, North American shape, normalizes to 10 digits (optional leading `+1`) |
| Pickup street / delivery address | Required, min 5 chars |
| Pickup city | Required, letters/spaces/hyphens only |
| Pickup postal code | Optional field, but if filled must match Canadian postal code shape (`A1A 1A1`) |
| Vehicle type / cuisine type / turnaround (selects) | Required — must not be the empty placeholder option |
| License number | Required, 4–20 chars, letters/digits/spaces/hyphens |
| Min order value | Optional field, but if filled must be a positive number |
| Available days | At least 1 day selected |

Validation runs on attempted step-advance / submit (not on every keystroke), and again on blur
once a field has been touched — same UX as most production forms: don't yell at someone before
they've finished typing, but don't let them walk past a broken field either.

---

## TASK 1 — Shared validators module

Create `src/lib/validators.js`:

```js
// Pure validation functions. Each returns `null` when the value is valid,
// or a short user-facing error string when it isn't. No side effects, no
// React — safe to import from any component or from a plain JS test file.

const NAME_RE = /^[a-zA-ZÀ-ÖØ-öø-ÿ' -]{2,50}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Accepts formats like: 2500001234, 250-000-1234, (250) 000-1234,
// 250.000.1234, +1 250 000 1234 — normalizes to compare digit count only.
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

// Postal code is intentionally optional at the DB level (schema.sql has no
// NOT NULL constraint) — only validate shape when something was entered.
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

// Optional numeric field — vendor.min_order_value has no NOT NULL either.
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

// Runs a { field: validatorFn } map against a form object and returns
// an errors object containing only the fields that failed. Empty object
// means the form (or step) is valid.
export function runValidators(form, rules) {
  const errors = {};
  for (const [field, rule] of Object.entries(rules)) {
    const error = rule(form[field]);
    if (error) errors[field] = error;
  }
  return errors;
}
```

---

## TASK 2 — `Field.jsx`: support inline errors

Open `src/components/cook/Field.jsx`. Add an optional `error` prop. Keep the existing
label/htmlFor wrapping behavior exactly as-is; add error text below the input, and flag the
input itself as invalid for a11y and for a red-border style hook:

```jsx
import { cloneElement } from "react";

export function Field({ label, htmlFor, error, children }) {
  const styledChild = error
    ? cloneElement(children, {
        className: [children.props.className, "field-input-error"].filter(Boolean).join(" "),
        "aria-invalid": true,
        "aria-describedby": `${htmlFor}-error`,
      })
    : children;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={htmlFor} className="field-label">
        {label}
      </label>
      {styledChild}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="text-xs font-body text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
```

If the current `Field.jsx` already has different internal structure (e.g. different wrapper
classes), keep that structure and just layer in the `error` prop / `cloneElement` / error
`<p>` — don't restructure the working parts.

Add the error-state class to `src/index.css`, in the same `@layer components` block as the
`.btn-*` classes:

```css
@layer components {
  /* ...existing .btn-* rules... */

  .field-input-error {
    @apply border-red-500 focus:ring-red-500 focus:border-red-500;
  }
}
```

(If `.field-input` doesn't use `focus:ring`/`focus:border` utilities today, just apply
`border-red-500` — match whatever focus-state pattern the existing `.field-input` class uses.)

---

## TASK 3 — Step-level validation helpers

Create `src/lib/formValidation.js` — one function per step/form, each returning an errors object
via `runValidators`. Keeping these separate from `validators.js` (which holds only the generic,
reusable rules) makes it obvious which fields belong to which form without hunting through
component files:

```js
import {
  runValidators,
  validateName,
  validateEmail,
  validatePhone,
  validateAddressLine,
  validateCity,
  validatePostalCode,
  validateSelect,
  validateLicenseNumber,
  validateMinOrder,
  validateDaysSelected,
} from "./validators.js";

export function validateCookStep1(form) {
  return runValidators(form, {
    firstName: (v) => validateName(v, "First name"),
    lastName: (v) => validateName(v, "Last name"),
    email: validateEmail,
    phone: validatePhone,
    pickupStreet: (v) => validateAddressLine(v, "Pickup street address"),
    pickupCity: (v) => validateCity(v, "City"),
    pickupPostalCode: validatePostalCode,
  });
}

export function validateCookStep3(form) {
  return runValidators(form, {
    turnaround: (v) => validateSelect(v, "turnaround time"),
    minOrder: validateMinOrder,
    availableDays: validateDaysSelected,
  });
}

export function validateDriverForm(form) {
  return runValidators(form, {
    firstName: (v) => validateName(v, "First name"),
    lastName: (v) => validateName(v, "Last name"),
    email: validateEmail,
    phone: validatePhone,
    vehicleType: (v) => validateSelect(v, "vehicle type"),
    licenseNumber: validateLicenseNumber,
  });
}

export function validateCheckoutForm(form) {
  return runValidators(form, {
    fullName: (v) => validateName(v, "Full name"),
    email: validateEmail,
    phone: validatePhone,
    deliveryAddress: (v) => validateAddressLine(v, "Delivery address"),
  });
}
```

If `BecomeCookPage.jsx`'s actual field names differ from what's assumed here (check against the
real `EMPTY_FORM` object first), update the keys in `validateCookStep1`/`validateCookStep3` to
match — the validator functions themselves don't need to change.

---

## TASK 4 — Wire into `StepBasicInfo.jsx` (Become a Cook, step 1)

Add an `errors` prop (passed down from `BecomeCookPage.jsx`, wired in Task 6) and pass it into
each `Field`:

```jsx
import { Field } from "./Field.jsx";

export function StepBasicInfo({ form, update, errors = {} }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="mb-1 text-xl font-medium text-midnight">Basic information</h2>
      <div className="grid grid-cols-2 gap-4">
        <Field label="First name" htmlFor="firstName" error={errors.firstName}>
          <input
            id="firstName"
            className="field-input"
            value={form.firstName}
            onChange={(e) => update("firstName", e.target.value)}
            placeholder="Ada"
          />
        </Field>
        <Field label="Last name" htmlFor="lastName" error={errors.lastName}>
          <input
            id="lastName"
            className="field-input"
            value={form.lastName}
            onChange={(e) => update("lastName", e.target.value)}
            placeholder="Okafor"
          />
        </Field>
      </div>
      <Field label="Email" htmlFor="email" error={errors.email}>
        <input
          id="email"
          type="email"
          className="field-input"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          placeholder="ada@example.com"
        />
      </Field>
      <Field label="Phone number" htmlFor="phone" error={errors.phone}>
        <input
          id="phone"
          type="tel"
          className="field-input"
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          placeholder="+1 (250) 000-0000"
        />
      </Field>
      <Field label="Pickup street address" htmlFor="pickupStreet" error={errors.pickupStreet}>
        <input
          id="pickupStreet"
          className="field-input"
          value={form.pickupStreet}
          onChange={(e) => update("pickupStreet", e.target.value)}
          placeholder="123 Main St"
        />
      </Field>
      <div className="grid grid-cols-2 gap-4">
        <Field label="City" htmlFor="pickupCity" error={errors.pickupCity}>
          <input
            id="pickupCity"
            className="field-input"
            value={form.pickupCity}
            onChange={(e) => update("pickupCity", e.target.value)}
            placeholder="Nanaimo"
          />
        </Field>
        <Field label="Postal code" htmlFor="pickupPostalCode" error={errors.pickupPostalCode}>
          <input
            id="pickupPostalCode"
            className="field-input"
            value={form.pickupPostalCode}
            onChange={(e) => update("pickupPostalCode", e.target.value)}
            placeholder="V9R 1A1"
          />
        </Field>
      </div>
    </div>
  );
}
```

Only the `error={...}` props and the `errors = {}` default param are new — everything else is
unchanged from the current file (per `fricaa-vendor-pickup-address-prompt.md` Task 5).

---

## TASK 5 — Wire into `StepAvailability.jsx` and `BecomeDriverPage.jsx`

**`StepAvailability.jsx`** — accept `errors` the same way, and surface it on the turnaround
select, the min-order input, and once near the day-picker (whichever element groups the day
toggle buttons — wrap it in a `Field`-less error line since day selection isn't a single input):

```jsx
{errors.availableDays && (
  <p role="alert" className="text-xs font-body text-red-600">
    {errors.availableDays}
  </p>
)}
```

Add this directly under the day-toggle button group's closing tag. For `turnaround` and
`minOrder`, wrap however those inputs currently render with `<Field label=... htmlFor=...
error={errors.turnaround}>` / `error={errors.minOrder}` respectively, same pattern as Task 4.

**`BecomeDriverPage.jsx`** — this file is fully known (from `fricaa-driver-portal-prompt.md`).
Add error state, validate on submit, and pass `error` into each existing `Field`:

```jsx
import { useState } from "react";
import { supabase } from "../lib/supabase.js";
import { Field } from "../components/cook/Field.jsx";
import { validateDriverForm } from "../lib/formValidation.js";

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  vehicleType: "",
  licenseNumber: "",
};

const VEHICLE_TYPES = ["Car", "SUV", "Van", "Motorcycle", "Bicycle"];

export default function BecomeDriverPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    // Clear that field's error as soon as the person edits it — don't make
    // them re-submit just to find out whether their fix worked.
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const fieldErrors = validateDriverForm(form);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const { error } = await supabase.rpc("submit_driver_application", {
      p_full_name: `${form.firstName} ${form.lastName}`.trim(),
      p_email: form.email,
      p_phone: form.phone,
      p_vehicle_type: form.vehicleType || null,
      p_license_number: form.licenseNumber || null,
    });

    if (error) {
      setSubmitError(
        error.code === "23505"
          ? "Looks like you've already applied with this email."
          : "Something went wrong. Please try again."
      );
      setSubmitting(false);
    } else {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <h1 className="mb-2 text-2xl font-heading text-forest">Application received!</h1>
        <p className="font-body text-midnight/70">
          We'll review your application and reach out by email once you're approved.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto flex max-w-lg flex-col gap-4 px-4 py-16"
    >
      <h1 className="mb-1 text-2xl font-heading text-forest">Become a driver</h1>
      <p className="mb-2 font-body text-sm text-midnight/60">
        Deliver Fricaa Foods orders on your own schedule.
      </p>

      <div className="grid grid-cols-2 gap-4">
        <Field label="First name" htmlFor="firstName" error={errors.firstName}>
          <input
            id="firstName"
            className="field-input"
            value={form.firstName}
            onChange={(e) => update("firstName", e.target.value)}
          />
        </Field>
        <Field label="Last name" htmlFor="lastName" error={errors.lastName}>
          <input
            id="lastName"
            className="field-input"
            value={form.lastName}
            onChange={(e) => update("lastName", e.target.value)}
          />
        </Field>
      </div>

      <Field label="Email" htmlFor="email" error={errors.email}>
        <input
          id="email"
          type="email"
          className="field-input"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
        />
      </Field>

      <Field label="Phone number" htmlFor="phone" error={errors.phone}>
        <input
          id="phone"
          type="tel"
          className="field-input"
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
        />
      </Field>

      <Field label="Vehicle type" htmlFor="vehicleType" error={errors.vehicleType}>
        <select
          id="vehicleType"
          className="field-input appearance-none"
          value={form.vehicleType}
          onChange={(e) => update("vehicleType", e.target.value)}
        >
          <option value="">Select vehicle…</option>
          {VEHICLE_TYPES.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </Field>

      <Field label="Driver's licence number" htmlFor="licenseNumber" error={errors.licenseNumber}>
        <input
          id="licenseNumber"
          className="field-input"
          value={form.licenseNumber}
          onChange={(e) => update("licenseNumber", e.target.value)}
        />
      </Field>

      {submitError && <p className="text-sm font-body text-red-600">{submitError}</p>}

      <button type="submit" disabled={submitting} className="btn btn-primary mt-2 px-6 py-2.5">
        {submitting ? "Submitting…" : "Submit application"}
      </button>
    </form>
  );
}
```

Note `required` attributes were dropped from the inputs and `noValidate` added to the `<form>` —
validation is now fully handled by `validateDriverForm` so the browser's native tooltip errors
don't show up alongside (and disagree with) the custom inline ones.

---

## TASK 6 — Wire step-advance validation into `BecomeCookPage.jsx`

Add `errors` state and validate before advancing past step 1 or step 3, and before final submit.
This builds on the existing step-2 dish-selection guard from
`fricaa-vendor-menu-fix-prompt.md` Task 4c — don't remove that, add alongside it:

```js
import { validateCookStep1, validateCookStep3 } from "../lib/formValidation.js";

// ...inside the component, alongside existing `step`/`form`/`submitting` state:
const [errors, setErrors] = useState({});

function goNext() {
  let stepErrors = {};
  if (step === 1) stepErrors = validateCookStep1(form);
  if (step === 3) stepErrors = validateCookStep3(form);

  if (Object.keys(stepErrors).length > 0) {
    setErrors(stepErrors);
    return;
  }

  setErrors({});
  setStep((s) => s + 1);
}
```

Replace the existing `onClick={() => setStep((s) => s + 1)}` on the "Continue" button with
`onClick={goNext}`. Keep the existing `disabled={step === 2 && Object.keys(form.selectedDishes
|| {}).length === 0}` guard on that same button as-is — step 2's dish-count check and step
1/3's field validation are independent checks that both need to pass.

Pass `errors` down to the relevant step components:

```jsx
{step === 1 && <StepBasicInfo form={form} update={update} errors={errors} />}
{step === 2 && <StepKitchen form={form} update={update} />}
{step === 3 && <StepAvailability form={form} update={update} errors={errors} />}
{step === 4 && <StepReview form={form} />}
```

Also clear a field's error as soon as it's edited, inside the existing `update()` function:

```js
function update(key, value) {
  setForm((f) => ({ ...f, [key]: value }));
  if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
}
```

Step 4 (review/submit) doesn't need its own validation pass — steps 1–3 are already gated on the
way in, so anything reaching the review screen has already passed. `handleSubmit`'s existing
Supabase-error handling (from `fricaa-vendor-pickup-address-prompt.md` Task 7b) is unchanged.

---

## TASK 7 — Wire into `CheckoutPage.jsx`

`fricaa-backend-prompt.md` Task 7 already specifies inline "required" errors under each empty
field on submit attempt — this task replaces that bare empty-check with the shared validators,
same pattern as Tasks 4–6:

```js
import { validateCheckoutForm } from "../lib/formValidation.js";

// ...inside the delivery-details form handling:
const [errors, setErrors] = useState({});

function updateDelivery(key, value) {
  setDeliveryDetails((d) => ({ ...d, [key]: value }));
  if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
}

async function handlePay() {
  const fieldErrors = validateCheckoutForm(deliveryDetails);
  if (Object.keys(fieldErrors).length > 0) {
    setErrors(fieldErrors);
    return;
  }
  setErrors({});
  // ...existing create-payment-intent call + redirect, unchanged
}
```

Wrap each of the four delivery-details inputs (full name, email, phone, delivery address) in
`Field` with the matching `error={errors.fieldName}`, same as Tasks 4–5. Note the checkout form's
field is `deliveryAddress` (a textarea) — `validateAddressLine` works the same on a textarea
value as an input value, no special-casing needed.

---

## Notes / things not done here

- **No live phone-number library** (e.g. `libphonenumber-js`) was added — the regex above checks
  shape and digit count only, not that the area code is real or the number is reachable. That's
  a deliberate scope call to avoid a new dependency; revisit if bad numbers become a real support
  problem.
- **Postal code validation is Canada-only** (`A1A 1A1` shape). Fine for now (Nanaimo, Vancouver
  Island), but the business plan's Phase 3 roadmap mentions no expansion outside BC/Canada, so
  this shouldn't need revisiting — flag if that changes.
- **This doc assumes current field names/shapes match the other prompt docs in this project.**
  If `BecomeCookPage.jsx`, `StepAvailability.jsx`, or `CheckoutPage.jsx` have since drifted from
  what's described in `CLAUDE.md` / `fricaa-backend-prompt.md` / `fricaa-vendor-pickup-address-prompt.md`,
  reconcile the field keys in `formValidation.js` against the real files first — the validator
  functions in `validators.js` don't need to change either way.
- **`fricaa_vendor` and `fricaa_driver` are not covered by this prompt** — their forms (vendor/driver
  login, set-password, ETA picker) are a separate, smaller follow-up session.

---

*Fricaa Foods form validation — generated for Claude Code session*
*Applies to: fricaa_frontend/ only (Become a Cook, Become a Driver, Checkout)*