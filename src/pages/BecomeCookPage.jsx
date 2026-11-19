import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase.ts";
import { geocodeAddress } from "../lib/geocode.js";
import { COOK_FORM_STEPS } from "../data/content.js";
import { CookHero } from "../components/cook/CookHero.jsx";
import { ProgressBar } from "../components/cook/ProgressBar.jsx";
import { StepBasicInfo } from "../components/cook/StepBasicInfo.jsx";
import { StepKitchen } from "../components/cook/StepKitchen.jsx";
import { StepAvailability } from "../components/cook/StepAvailability.jsx";
import { StepReview } from "../components/cook/StepReview.jsx";
import { Confirmation } from "../components/cook/Confirmation.jsx";
import { validateCookStep1, validateCookStep3 } from "../lib/formValidation.js";

const STORAGE_KEY = "fricaa-cook-application";
const TOTAL_STEPS = COOK_FORM_STEPS.length;

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  pickupStreet: "",
  pickupUnit: "",
  pickupCity: "",
  pickupPostalCode: "",
  pickupLat: null,
  pickupLng: null,
  cuisineType: "",
  selectedDishes: {},
  foodHandler: "",
  availableDays: [],
  turnaround: "",
  minOrder: "",
  ownDelivery: "",
  agreedToTerms: false,
  privacyAgreed: false,
  ageConfirmed: false,
};
function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...EMPTY_FORM, ...JSON.parse(raw) } : EMPTY_FORM;
  } catch {
    return EMPTY_FORM;
  }
}

export function BecomeCookPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [form, setForm] = useState(loadSaved);
  const [errors, setErrors] = useState({});

  // Auto-save progress on every change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    } catch {
      /* storage unavailable */
    }
  }, [form]);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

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

  function toggleDay(day) {
    setForm((f) => ({
      ...f,
      availableDays: f.availableDays.includes(day)
        ? f.availableDays.filter((d) => d !== day)
        : [...f.availableDays, day],
    }));
  }

  async function handleSubmit() {
  setSubmitting(true);
  setSubmitError(null);

  const foodIds = Object.keys(form.selectedDishes || {});

  // Mapbox's address search intentionally doesn't match on unit/apt
  // numbers, so the cook types that separately — fold it into the street
  // line here, right before it's sent. No schema/RPC change needed for
  // this part, it's just string composition.
  const pickupStreet = form.pickupUnit?.trim()
    ? `${form.pickupUnit.trim()} - ${form.pickupStreet}`
    : form.pickupStreet;

  // Fallback geocode: pickupLat/pickupLng only get set when the cook
  // actually clicks a suggestion from AddressAutofill's dropdown. If the
  // browser's own native autofill wrote the address in directly instead
  // (bypassing Mapbox's dropdown entirely), those stay null. Catch that
  // here with a one-off lookup so coordinates still make it through
  // whenever possible, without blocking submission if it fails.
  let pickupLat = form.pickupLat;
  let pickupLng = form.pickupLng;

  if (pickupLat == null || pickupLng == null) {
    const addressForGeocode = [form.pickupStreet, form.pickupCity, form.pickupPostalCode]
      .filter(Boolean)
      .join(", ");
    const fallback = await geocodeAddress(addressForGeocode);
    if (fallback) {
      pickupLat = fallback.lat;
      pickupLng = fallback.lng;
    }
  }
const { error } = await supabase.rpc("submit_vendor_application", {
  p_full_name: `${form.firstName} ${form.lastName}`.trim(),
  p_email: form.email,
  p_phone: form.phone || null,
  p_pickup_street: form.pickupStreet || null,
  p_pickup_city: form.pickupCity || null,
  p_pickup_postal_code: form.pickupPostalCode || null,
  p_pickup_lat: form.pickupLat ?? null,
  p_pickup_lng: form.pickupLng ?? null,
  p_cuisine_type: form.cuisineType || null,
  p_has_food_cert: form.foodHandler === "Yes",
  p_available_days: form.availableDays.join(", ") || null,
  p_turnaround_time: form.turnaround || null,
  p_min_order_value: form.minOrder ? Number(form.minOrder) : null,
  p_own_delivery: form.ownDelivery === "Yes",
  p_food_ids: foodIds,
  p_age_confirmed: form.ageConfirmed,
});

  if (error) {
  setSubmitError(
    error.message?.includes("AGE_NOT_CONFIRMED")
      ? "You must confirm you are 18 or older to apply as a cook."
      : error.message?.includes("NO_DISHES")
      ? "Please select at least one dish you can cook."
      : "Something went wrong. Please try again."
  );
  setSubmitting(false);
} else {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
  setSubmitted(true);
}

  if (error) {
    setSubmitError(
      error.message?.includes("NO_DISHES")
        ? "Please select at least one dish you can cook."
        : error.message?.includes("AGE_NOT_CONFIRMED")
        ? "You must confirm you are 18 or older to apply."
        : "Something went wrong. Please try again."
    );
    setSubmitting(false);
  } else {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setSubmitted(true);
  }
}

  if (submitted) return <Confirmation firstName={form.firstName} />;

  return (
    <main className="min-h-screen bg-cream">
      <CookHero />

      <section className="px-5 py-16 md:px-20">
        <div className="mx-auto max-w-[600px]">
          <ProgressBar step={step} />

          <div className="rounded-2xl bg-white p-7 shadow-sm">
            {step === 1 && <StepBasicInfo form={form} update={update} errors={errors} />}
            {step === 2 && <StepKitchen form={form} update={update} />}
            {step === 3 && (
              <StepAvailability
                form={form}
                update={update}
                onToggleDay={toggleDay}
                errors={errors}
              />
            )}
            {step === 4 && <StepReview form={form} update={update} />}

            {submitError && (
              <p className="mt-4 text-sm font-body text-red-600">{submitError}</p>
            )}

            {/* Navigation */}
<div className="mt-8 flex justify-between">
  {step > 1 ? (
    <button
      type="button"
      onClick={() => setStep((s) => s - 1)}
      disabled={submitting}
      className="btn btn-ghost-green px-5 py-2.5"
    >
      Back
    </button>
  ) : (
    <span />
  )}
  {step < TOTAL_STEPS ? (
    <button
      type="button"
      onClick={goNext}
      disabled={
  (step === 2 && Object.keys(form.selectedDishes || {}).length === 0) ||
  (step === TOTAL_STEPS && !form.ageConfirmed)
}
      className="btn btn-primary px-6 py-2.5"
    >
      Continue
    </button>
  ) : (
    <button
      type="button"
      disabled={!form.agreedToTerms || !form.privacyAgreed || !form.ageConfirmed || submitting}
    
      onClick={handleSubmit}
      className="btn btn-primary px-6 py-2.5"
    >
      {submitting ? "Submitting…" : "Submit application"}
    </button>
  )}
</div>
          </div>
        </div>
      </section>
    </main>
  );
}