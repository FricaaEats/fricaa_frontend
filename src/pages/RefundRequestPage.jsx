import { useState } from "react";
import { Field } from "../components/cook/Field.jsx";

const EMPTY_FORM = {
  orderId: "",
  fullName: "",
  email: "",
  reason: "",
};

export function RefundRequestPage() {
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

    const fieldErrors = {};
    if (!form.fullName?.trim()) fieldErrors.fullName = "Name is required";
    if (!form.email?.trim()) fieldErrors.email = "Email is required";
    if (!form.reason?.trim()) fieldErrors.reason = "Please tell us the reason";

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-refund-request`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: form.orderId || "Not provided",
            fullName: form.fullName,
            email: form.email,
            reason: form.reason,
          }),
        }
      );

      if (!res.ok) {
        const data = await res.json();
        setSubmitError(data.error || "Failed to submit request. Please try again.");
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
    } catch (err) {
      console.error("Refund request error:", err);
      setSubmitError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <h1 className="mb-2 text-2xl font-heading text-forest">Request received</h1>
        <p className="font-body text-midnight/70">
          We'll review your refund request and get in touch shortly. Check your email for updates.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto flex max-w-lg flex-col gap-4 px-4 py-16">
      <h1 className="mb-1 text-2xl font-heading text-forest">Request a refund</h1>
      <p className="mb-4 font-body text-sm text-midnight/60">
        Fill out the form below and we'll review your request.
      </p>

      <Field label="Order ID (if you have it)" htmlFor="orderId">
        <input
          id="orderId"
          className="field-input"
          value={form.orderId}
          onChange={(e) => update("orderId", e.target.value)}
          placeholder="Optional"
        />
      </Field>

      <Field label="Full name" htmlFor="fullName" error={errors.fullName}>
        <input
          id="fullName"
          className="field-input"
          value={form.fullName}
          onChange={(e) => update("fullName", e.target.value)}
        />
      </Field>

      <Field label="Email" htmlFor="email" error={errors.email}>
        <input
          id="email"
          type="email"
          className="field-input"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
        />
      </Field>

      <Field label="Reason for refund" htmlFor="reason" error={errors.reason}>
        <textarea
          id="reason"
          className="field-input min-h-32"
          value={form.reason}
          onChange={(e) => update("reason", e.target.value)}
          placeholder="Please explain why you're requesting a refund"
        />
      </Field>

      {submitError && <p className="text-sm font-body text-red-600">{submitError}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="btn btn-primary mt-2 px-6 py-2.5"
      >
        {submitting ? "Submitting…" : "Submit request"}
      </button>
    </form>
  );
}
