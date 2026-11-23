import { useCallback, useEffect, useRef, useState } from "react";
import { Check, ExternalLink, Loader2 } from "lucide-react";
import { Link } from "react-router";
import { AddressAutofill } from "@mapbox/search-js-react";
import { supabase } from "../../lib/supabase.ts";
import { Field } from "../cook/Field.jsx";
import { FoodImage } from "../FoodImage.jsx";
import { useBusinessHours } from "../../hooks/useBusinessHours.js";
import { validateCheckoutForm } from "../../lib/formValidation.js";
import { geocodeAddress } from "../../lib/geocode.js";
import { isInDeliveryArea, NANAIMO_BBOX } from "../../lib/deliveryArea.js";
import { mountTurnstile } from "../../lib/turnstile.js";
import { quizCall, quizStorage, readFunctionError } from "../../lib/quizApi.js";

const OUT_OF_AREA = "We only deliver within Nanaimo, BC. Please check your delivery address.";

export function FreeMealClaim({ attemptToken, claimToken, email, special }) {
  const { isOpen, message } = useBusinessHours();

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [meals, setMeals] = useState([]);
  const [alreadyClaimed, setAlreadyClaimed] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  // Unit/apartment is a separate field: Mapbox does not match unit numbers.
  const [addressLine2, setAddressLine2] = useState("");
  const [deliveryCoords, setDeliveryCoords] = useState({ lat: null, lng: null });
  const [errors, setErrors] = useState({});
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [tosAgreed, setTosAgreed] = useState(false);
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const [smsOptIn, setSmsOptIn] = useState(false);
  const [captchaToken, setCaptchaToken] = useState(null);
  const [formError, setFormError] = useState(null);
  const [claiming, setClaiming] = useState(false);
  const [done, setDone] = useState(false);

  const captchaRef = useRef(null);
  const widgetRef = useRef(null);

  const loadMeals = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    const { data, error } = await quizCall("free_meals", { attemptToken });
    setLoading(false);
    if (error) {
      setLoadError(
        error === "not_a_winner"
          ? "This prize is no longer available."
          : "Could not load the meal list. Please refresh the page.",
      );
      return;
    }
    setMeals(data.meals);
    setAlreadyClaimed(data.claimed === true);
    if (data.claimed) quizStorage.clearAll(special);
  }, [attemptToken, special]);

  // Loads once per attempt.
  useEffect(() => {
    loadMeals();
  }, [loadMeals]);

  const showForm = isOpen && !done && !alreadyClaimed && !loading && !loadError && meals.length > 0;

  // Turnstile only mounts while the submit form is visible.
  useEffect(() => {
    if (!showForm || !captchaRef.current) return;
    const widget = mountTurnstile(captchaRef.current, { onChange: setCaptchaToken });
    widgetRef.current = widget;
    return () => {
      widget.destroy();
      widgetRef.current = null;
    };
  }, [showForm]);

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function handleClaim() {
    if (claiming) return;
    setFormError(null);

    if (!selectedId) {
      setFormError("Choose your free meal first.");
      return;
    }

    const fieldErrors = validateCheckoutForm({ ...form, email });
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      const firstField = Object.keys(fieldErrors)[0];
      document.getElementById(`claim-${firstField}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    if (!ageConfirmed || !tosAgreed || !privacyAgreed) {
      setFormError("Please tick the boxes above to continue.");
      return;
    }
    if (!captchaToken) {
      setFormError("Please complete the verification check.");
      return;
    }

    setClaiming(true);

    // Same fallback as checkout: the browser's own autofill skips Mapbox's
    // dropdown, so coordinates may be missing.
    let coords = deliveryCoords;
    if (coords.lat == null || coords.lng == null) {
      const fallback = await geocodeAddress(form.address);
      if (fallback) {
        coords = fallback;
        setDeliveryCoords(fallback);
      }
    }

    if (!isInDeliveryArea(coords.lat, coords.lng)) {
      setErrors((e) => ({ ...e, address: OUT_OF_AREA }));
      setClaiming(false);
      return;
    }

    const fullAddress = addressLine2.trim()
      ? `${addressLine2.trim()} - ${form.address}`
      : form.address;

    const { data, error } = await supabase.functions.invoke("claim-free-meal", {
      body: {
        claimToken,
        foodId: selectedId,
        deliveryDetails: {
          name: form.name,
          email,
          phone: form.phone,
          address: fullAddress,
          smsOptIn,
        },
        deliveryLat: coords.lat,
        deliveryLng: coords.lng,
        ageConfirmed,
        captchaToken,
      },
    });

    if (error) {
      const code = await readFunctionError(error);
      // Tokens are single-use.
      widgetRef.current?.reset();
      setClaiming(false);
      if (code === "claim_invalid") {
        quizStorage.clearAll(special);
        setAlreadyClaimed(true);
      } else if (code === "meal_unavailable") {
        setSelectedId(null);
        setFormError("That dish is no longer available. Please pick another.");
        loadMeals();
      } else {
        setFormError(code ?? "Could not place your order. Please try again.");
      }
      return;
    }

    if (!data?.orderId) {
      widgetRef.current?.reset();
      setClaiming(false);
      setFormError("Could not place your order. Please try again.");
      return;
    }

    quizStorage.clearAll(special);
    setDone(true);
  }

  if (done) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-xl border-2 border-forest bg-forest/5 p-5">
        <div className="flex items-center gap-2 text-forest">
          <Check size={20} aria-hidden="true" />
          <p className="text-lg font-medium font-heading">Your free meal is on its way!</p>
        </div>
        <p className="text-sm font-body text-midnight/80">
          If you opted in, you will get the usual order texts on your phone.
        </p>
      </div>
    );
  }

  if (alreadyClaimed) {
    return <p className="text-sm font-body text-midnight/80">Your free meal has already been claimed.</p>;
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm font-body text-midnight/60">
        <Loader2 size={16} className="animate-spin" aria-hidden="true" />
        Loading your meal options…
      </div>
    );
  }

  if (loadError) {
    return <p role="alert" className="text-sm font-body text-red-600">{loadError}</p>;
  }

  if (meals.length === 0) {
    return (
      <p className="text-sm font-body text-midnight/80">
        Free meals are being restocked. Keep this tab open or come back on this device later.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium font-heading text-midnight/75">Pick your free meal</p>
        {meals.map((meal) => {
          const selected = selectedId === meal.id;
          return (
            <button
              key={meal.id}
              type="button"
              onClick={() => setSelectedId(meal.id)}
              aria-pressed={selected}
              className={`flex w-full items-center gap-3 rounded-xl border-2 bg-white p-3 text-left transition-colors duration-150 ${
                selected ? "border-forest ring-2 ring-forest/30" : "border-black/10 hover:border-forest/50"
              }`}
            >
              <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                <FoodImage dish={{ name: meal.name, img_url: meal.imgUrl }} className="h-full w-full" />
              </div>
              <div className="flex flex-1 flex-col gap-0.5">
                <p className="text-sm font-medium text-midnight">{meal.name}</p>
                {meal.description && (
                  <p className="line-clamp-2 text-xs font-body text-midnight/60">{meal.description}</p>
                )}
                <p className="text-xs font-medium text-forest">
                  Free <span className="font-normal text-midnight/50">(value ${meal.price.toFixed(2)})</span>
                </p>
              </div>
              {selected && <Check size={18} className="shrink-0 text-forest" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      {!isOpen && (
        <div className="flex flex-col gap-3 rounded-lg border-l-4 border-gold bg-gold/10 p-4">
          <p className="text-sm font-body text-midnight/80">
            We're closed right now. Come back to this page on this device during opening hours to claim your meal.
          </p>
          <p className="text-xs font-body text-midnight/60">{message}</p>
        </div>
      )}

      {showForm && (
        <form onSubmit={(e) => e.preventDefault()} noValidate className="flex flex-col gap-4">
          <Field label="Full name" htmlFor="claim-name" error={errors.name}>
            <input
              id="claim-name"
              className="field-input"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="Ada Okafor"
            />
          </Field>
          <Field label="Email (from your quiz)" htmlFor="claim-email">
            <input id="claim-email" className="field-input" value={email} readOnly />
          </Field>
          <Field label="Mobile number" htmlFor="claim-phone" error={errors.phone}>
            <input
              id="claim-phone"
              type="tel"
              className="field-input"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="+1 (250) 000-0000"
            />
          </Field>
          <Field label="Delivery address" htmlFor="claim-address" error={errors.address}>
            <AddressAutofill
              accessToken={import.meta.env.VITE_MAPBOX_ACCESS_TOKEN}
              options={{
                country: "ca",
                language: "en",
                bbox: [NANAIMO_BBOX.minLng, NANAIMO_BBOX.minLat, NANAIMO_BBOX.maxLng, NANAIMO_BBOX.maxLat],
              }}
              onRetrieve={(response) => {
                const feature = response.features[0];
                const [lng, lat] = feature.geometry.coordinates;
                set("address", feature.properties.full_address ?? feature.properties.place_formatted);
                setDeliveryCoords({ lat, lng });
                setErrors((e) => ({ ...e, address: isInDeliveryArea(lat, lng) ? undefined : OUT_OF_AREA }));
              }}
            >
              <input
                id="claim-address"
                className="field-input"
                autoComplete="address-line1"
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
                placeholder="123 Bowen Rd, Nanaimo, BC V9S 1G4"
              />
            </AddressAutofill>
          </Field>
          <Field label="Apartment / unit / suite (optional)" htmlFor="claim-address2">
            <input
              id="claim-address2"
              className="field-input"
              autoComplete="address-line2"
              value={addressLine2}
              onChange={(e) => setAddressLine2(e.target.value)}
              placeholder="Unit 121"
            />
          </Field>

          <div className="space-y-3">
            <label className="flex items-start gap-2 text-sm font-body text-midnight/80">
              <input
                type="checkbox"
                checked={ageConfirmed}
                onChange={(e) => setAgeConfirmed(e.target.checked)}
                className="mt-0.5 accent-forest"
              />
              <span>I confirm I am 18 years of age or older.</span>
            </label>

            <label className="flex items-start gap-2 text-sm font-body text-midnight/80">
              <input
                type="checkbox"
                checked={tosAgreed}
                onChange={(e) => setTosAgreed(e.target.checked)}
                className="mt-0.5 accent-forest"
              />
              <span>
                I agree to the{" "}
                <Link to="/terms-of-service" target="_blank" className="inline-flex items-center gap-1 text-forest hover:underline">
                  Terms of Service
                  <ExternalLink size={14} />
                </Link>
              </span>
            </label>

            <label className="flex items-start gap-2 text-sm font-body text-midnight/80">
              <input
                type="checkbox"
                checked={privacyAgreed}
                onChange={(e) => setPrivacyAgreed(e.target.checked)}
                className="mt-0.5 accent-forest"
              />
              <span>
                I agree to the{" "}
                <Link to="/privacy-policy" target="_blank" className="inline-flex items-center gap-1 text-forest hover:underline">
                  Privacy Policy
                  <ExternalLink size={14} />
                </Link>
              </span>
            </label>

            <label className="flex items-start gap-2 text-sm font-body text-midnight/80">
              <input
                type="checkbox"
                checked={smsOptIn}
                onChange={(e) => setSmsOptIn(e.target.checked)}
                className="mt-0.5 accent-forest"
              />
              <span>
                Text me order updates from Fricaa Foods. Msg & data rates may apply. Reply STOP to opt out.{" "}
                <Link to="/terms-of-service" target="_blank" className="inline-flex items-center gap-1 text-forest hover:underline">
                  Terms
                  <ExternalLink size={12} />
                </Link>{" "}
                and{" "}
                <Link to="/privacy-policy" target="_blank" className="inline-flex items-center gap-1 text-forest hover:underline">
                  Privacy
                  <ExternalLink size={12} />
                </Link>
              </span>
            </label>
          </div>

          <div ref={captchaRef} />

          {formError && <p role="alert" className="text-sm font-body text-red-600">{formError}</p>}

          <button
            type="button"
            onClick={handleClaim}
            disabled={claiming || !captchaToken}
            className="btn btn-primary w-full py-3 text-base"
          >
            {claiming ? "Placing your order…" : "Claim my free meal"}
          </button>
        </form>
      )}
    </div>
  );
}
