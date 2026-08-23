import { useState } from "react";
import { supabase } from "../lib/supabase.ts";
import { ExternalLink } from "lucide-react";
import { Field } from "../components/cook/Field.jsx";
import { validateDriverForm } from "../lib/formValidation.js";

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  vehicleType: "",
  licenseNumber: "",
  ageConfirmed: false,
  tosAgreed: false,
  privacyAgreed: false,
};

const VEHICLE_TYPES = ["Car", "SUV", "Van", "Motorcycle", "Bicycle"];

export function BecomeDriverPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const fieldErrors = validateDriverForm(form);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setSubmitError(null);

    const { error } = await supabase.rpc("submit_driver_application", {
      p_full_name: `${form.firstName} ${form.lastName}`.trim(),
      p_email: form.email,
      p_phone: form.phone,
      p_vehicle_type: form.vehicleType || null,
      p_license_number: form.licenseNumber || null,
      p_age_confirmed: form.ageConfirmed,
    });

    if (error) {
      setSubmitError(
        error.code === "23505"
          ? "Looks like you've already applied with this email."
          : error.message?.includes("AGE_NOT_CONFIRMED")
          ? "You must confirm you are 18 or older to apply."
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
    <form onSubmit={handleSubmit} noValidate className="mx-auto flex max-w-lg flex-col gap-4 px-4 py-16">
      <h1 className="mb-1 text-2xl font-heading text-forest">Become a driver</h1>
      <p className="mb-2 font-body text-sm text-midnight/60">
        Deliver Fricaa Foods orders on your own schedule.
      </p>

      <div className="grid grid-cols-2 gap-4">
        <Field label="First name" htmlFor="firstName" error={errors.firstName}>
          <input id="firstName" className="field-input"
            value={form.firstName} onChange={(e) => update("firstName", e.target.value)} />
        </Field>
        <Field label="Last name" htmlFor="lastName" error={errors.lastName}>
          <input id="lastName" className="field-input"
            value={form.lastName} onChange={(e) => update("lastName", e.target.value)} />
        </Field>
      </div>

      <Field label="Email" htmlFor="email" error={errors.email}>
        <input id="email" type="email" className="field-input"
          value={form.email} onChange={(e) => update("email", e.target.value)} />
      </Field>

      <Field label="Phone number" htmlFor="phone" error={errors.phone}>
        <input id="phone" type="tel" className="field-input"
          value={form.phone} onChange={(e) => update("phone", e.target.value)} />
      </Field>

      <Field label="Vehicle type" htmlFor="vehicleType" error={errors.vehicleType}>
        <select id="vehicleType" className="field-input appearance-none"
          value={form.vehicleType} onChange={(e) => update("vehicleType", e.target.value)}>
          <option value="">Select vehicle…</option>
          {VEHICLE_TYPES.map((v) => <option key={v}>{v}</option>)}
        </select>
      </Field>

      <Field label="Driver's licence number" htmlFor="licenseNumber" error={errors.licenseNumber}>
        <input id="licenseNumber" className="field-input"
          value={form.licenseNumber} onChange={(e) => update("licenseNumber", e.target.value)} />
      </Field>

      {submitError && <p className="text-sm font-body text-red-600">{submitError}</p>}

      <div className="mt-4 space-y-3">
        <label className="flex items-start gap-2 text-sm font-body text-midnight/80">
          <input
            type="checkbox"
            checked={form.tosAgreed}
            onChange={(e) => update("tosAgreed", e.target.checked)}
            className="mt-0.5 accent-forest"
          />
          <span>
            I agree to the{" "}
            <a
              href="/terms-of-service"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-forest hover:underline"
            >
              Terms of Service
              <ExternalLink size={14} />
            </a>
          </span>
        </label>

        <label className="flex items-start gap-2 text-sm font-body text-midnight/80">
          <input
            type="checkbox"
            checked={form.privacyAgreed}
            onChange={(e) => update("privacyAgreed", e.target.checked)}
            className="mt-0.5 accent-forest"
          />
          <span>
            I agree to the{" "}
            <a
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-forest hover:underline"
            >
              Privacy Policy
              <ExternalLink size={14} />
            </a>
          </span>
        </label>

        <label className="flex items-start gap-2 text-sm font-body text-midnight/80">
          <input
            type="checkbox"
            checked={form.ageConfirmed}
            onChange={(e) => update("ageConfirmed", e.target.checked)}
            className="mt-0.5 accent-forest"
          />
          <span>I confirm I am 18 years of age or older.</span>
        </label>
      </div>

      <button type="submit" disabled={submitting || !form.ageConfirmed || !form.tosAgreed || !form.privacyAgreed} className="btn btn-primary mt-4 px-6 py-2.5">
        {submitting ? "Submitting…" : "Submit application"}
      </button>
    </form>
  );
}
