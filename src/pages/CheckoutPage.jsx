import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { ExternalLink } from "lucide-react";
import { ShoppingCart, Plus, Minus, X } from "lucide-react";
import { useCart } from "../context/cartContext.js";
import { useBusinessHours } from "../hooks/useBusinessHours.js";
import { supabase } from "../lib/supabase.ts";
import { AddressAutofill } from "@mapbox/search-js-react";
import { Field } from "../components/cook/Field.jsx";
import { SmsConsentCheckbox } from "../components/SmsConsentCheckbox.jsx";
import { validateCheckoutForm } from "../lib/formValidation.js";
import { geocodeAddress } from "../lib/geocode.js";
import { isInDeliveryArea, NANAIMO_BBOX } from "../lib/deliveryArea.js";
import { loadSavedCustomer, saveCustomer, clearSavedCustomer } from "../lib/savedCustomer.js";

const DELIVERY_FEE = 5;
// BC prepared food/delivery is GST-only (5%), no PST — see PST Bulletin 120.
// Matches the GST_TAX_RATE_ID applied server-side in create-payment-intent.
// Shown here purely for display so this page's total matches what Stripe's
// checkout page actually charges — the real tax calculation and the actual
// charge always happen server-side, this is not the source of truth.
const GST_RATE = 0.05;
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || "0x4AAAAAAD4AbuUKNNwGQ6gb";

export function CheckoutPage() {
  const { items, count, total, removeFromCart, decrementQuantity, addToCart } = useCart();
  const { isOpen, message } = useBusinessHours();
  const [deliveryCoords, setDeliveryCoords] = useState({ lat: null, lng: null });

  
  // Device-local "Remember my details" — read once on mount (lazy init, so the
  // form never flashes empty). Every field stays editable after prefill.
  const [savedOnLoad] = useState(() => loadSavedCustomer());
  const [form, setForm] = useState(() => ({
    name: savedOnLoad?.name ?? "",
    email: savedOnLoad?.email ?? "",
    phone: savedOnLoad?.phone ?? "",
    address: savedOnLoad?.address ?? "",
  }));
  const [showWelcome, setShowWelcome] = useState(() => Boolean(savedOnLoad?.name));
  const returningName = savedOnLoad?.name?.trim().split(/\s+/)[0] ?? "";
  const [rememberDetails, setRememberDetails] = useState(true);
  // Kept separate from `form.address` — Mapbox's address search intentionally
  // doesn't match on apartment/unit numbers (most geocoders can't reliably
  // index every unit in every building), so it has to be its own field that
  // the person fills in by hand after picking their street address. The two
  // get combined into one string right before the order is sent — see
  // handlePay.
  const [addressLine2, setAddressLine2] = useState(() => savedOnLoad?.unit ?? "");
  const [errors, setErrors] = useState({});
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState(null);
  // One box covers Terms + Privacy. The Terms state the 18+ requirement, so
  // agreeing to them is the age attestation too (see ageConfirmed in the body).
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [serviceAreaConfirmed, setServiceAreaConfirmed] = useState(false);
  const [smsOptIn, setSmsOptIn] = useState(false);
  const [discountCode, setDiscountCode] = useState("");
  const [discountError, setDiscountError] = useState(null);

  // ── Captcha state + widget mount ──
  const [captchaToken, setCaptchaToken] = useState(null);
  const captchaRef = useRef(null);
  const widgetIdRef = useRef(null);

  useEffect(() => {
    if (!captchaRef.current || count === 0) return;

    function renderWidget() {
      if (!window.turnstile) {
        // Script hasn't finished loading yet — try again shortly.
        setTimeout(renderWidget, 200);
        return;
      }
      widgetIdRef.current = window.turnstile.render(captchaRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token) => setCaptchaToken(token),
        "expired-callback": () => setCaptchaToken(null),
        "error-callback": () => setCaptchaToken(null),
      });
    }

    renderWidget();

    return () => {
      if (window.turnstile && widgetIdRef.current) {
        window.turnstile.remove(widgetIdRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function handlePay() {
    const fieldErrors = validateCheckoutForm(form);

    
  if (Object.keys(fieldErrors).length > 0) {
    setErrors(fieldErrors);
    // Scroll to the first invalid field so the error is actually visible,
    // instead of silently doing nothing if it's above/below the fold.
    const firstErrorField = Object.keys(fieldErrors)[0];
    document.getElementById(firstErrorField)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    return;
  }
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    if (!captchaToken) {
      setPayError("Please complete the verification check.");
      return;
    }

    setPaying(true);
    setPayError(null);

    // deliveryCoords only gets set when the person actually clicks a
    // suggestion from AddressAutofill's dropdown. If the browser's own
    // native autofill wrote the address in directly instead, that dropdown
    // never fired and deliveryCoords is still null — catch that here with
    // a one-off fallback geocode before sending the order. Doesn't block
    // checkout if this fails; coords just stay null.
    let coords = deliveryCoords;
    if (coords.lat == null || coords.lng == null) {
      const fallback = await geocodeAddress(form.address);
      if (fallback) {
        coords = fallback;
        setDeliveryCoords(fallback);
      }
    }

    if (!isInDeliveryArea(coords.lat, coords.lng)) {
      setErrors((e) => ({ ...e, address: "We only deliver within Nanaimo, BC. Please check your delivery address." }));
      setPaying(false);
      return;
    }

    // Remember or forget the details now, after validation has passed and
    // before handing off to Stripe. Saving here (not after payment) means a
    // declined card still returns the customer to a filled-in form.
    if (rememberDetails) {
      saveCustomer({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        unit: addressLine2.trim(),
      });
    } else {
      clearSavedCustomer();
    }

    // Fold the unit/apartment number into one delivery-address string —
    // "Unit 121 - 1720 Dufferin Crescent, Nanaimo, BC ...". Only prefix it
    // when the person actually filled it in; leave the address untouched
    // otherwise.
    const fullAddress = addressLine2.trim()
      ? `${addressLine2.trim()} - ${form.address}`
      : form.address;

    try {
      const { data, error } = await supabase.functions.invoke(
  "create-payment-intent",
  {
    body: {
      cartItems: items.map((i) => ({
        food_id: i.dish.id,
        quantity: i.qty,
      })),
      deliveryDetails: {
        name: form.name,
        email: form.email,
        phone: form.phone,
        address: fullAddress,
        smsOptIn,
      },
      deliveryLat: coords.lat,
      deliveryLng: coords.lng,
      // Always true here: the Pay button is disabled until termsAgreed, and
      // the Terms state the 18+ requirement. Kept in the body because
      // create-payment-intent still rejects requests without it.
      ageConfirmed: true,
      captchaToken,
      discountCode: discountCode || undefined,
    },
  },
);

      if (error) {
  let message = error?.message ?? "Payment failed. Please try again.";
  try {
    const body = await error?.context?.json();
    if (body?.error === 'invalid_discount_code') {
      setDiscountError("That code isn't valid or has expired.");
      setPaying(false);
      return;
    }
    if (body?.error) message = body.error;
  } catch {
    // fall back to the generic message
  }
  throw new Error(message);
}

      if (!data?.url) {
  throw new Error("No checkout URL returned.");
}

      window.location.href = data.url;
    } catch (err) {
      setPayError(err.message ?? "Payment failed. Please try again.");
      setPaying(false);
      // Reset the widget so they can retry — tokens are single-use.
      if (window.turnstile && widgetIdRef.current) {
        window.turnstile.reset(widgetIdRef.current);
        setCaptchaToken(null);
      }
    }
  }
// Empty cart guard.
  if (count === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cream px-5 py-20">
        <div className="flex max-w-sm flex-col items-center gap-5 text-center">
          <ShoppingCart size={48} className="text-forest/30" />
          <p className="font-body text-midnight/60">Your cart is empty.</p>
          <Link to="/menu" className="btn btn-primary">
            Browse the menu
          </Link>
        </div>
      </main>
    );
  }

  // Closed guard — blocks checkout even if someone lands here directly via
  // URL with items already in a stale/persisted cart.
  if (!isOpen) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cream px-5 py-20">
        <div className="flex max-w-sm flex-col items-center gap-5 text-center">
          <ShoppingCart size={48} className="text-forest/30" />
          <h1 className="text-2xl font-heading text-forest">We're closed right now</h1>
          <p className="font-body text-midnight/60">{message}</p>
          <Link to="/menu" className="btn btn-primary">
            Back to menu
          </Link>
        </div>
      </main>
    );
  }

  const subtotal = total;
  // GST applied on subtotal + delivery combined, matching how
  // create-payment-intent taxes each line item server-side. Stripe rounds
  // tax per line item rather than on one combined figure, so this can be a
  // cent or two off from what Stripe's own checkout page shows — cosmetic
  // only, the actual charge is always computed server-side, never here.
  const preTaxTotal = subtotal + DELIVERY_FEE;
  const gst = preTaxTotal * GST_RATE;
  const grandTotal = preTaxTotal + gst;

  return (

    <main className="min-h-screen bg-cream px-5 py-12 md:px-20">
      <div className="mx-auto max-w-[720px]">
        <h1 className="mb-8 text-3xl font-medium text-midnight">Checkout</h1>

        <div className="flex flex-col gap-6">
          {/* ── Order summary ── */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-medium text-midnight">
              Your order
            </h2>
            <div className="flex flex-col gap-4">
              {items.map(({ dish, qty }) => (
                <div key={dish.id} className="flex items-center justify-between border-b border-black/8 pb-4 last:border-b-0 last:pb-0">
                  <div className="flex-1">
                    <p className="text-sm font-body text-midnight/80">{dish.name}</p>
                    <p className="text-xs font-body text-midnight/50">${dish.price.toFixed(2)} each</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => decrementQuantity(dish.id)}
                        aria-label="Decrease quantity"
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-black/15 transition-all duration-150 hover:bg-neutral-50 active:scale-95"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-6 text-center text-sm font-medium">{qty}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(dish, 1)}
                        aria-label="Increase quantity"
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-black/15 transition-all duration-150 hover:bg-neutral-50 active:scale-95"
                      >

                        <Plus size={11} />
                      </button>
                    </div>
                    <span className="w-20 text-right text-sm font-medium text-midnight">
                      ${(dish.price * qty).toFixed(2)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(dish.id)}
                      aria-label="Remove item"
                      className="flex h-6 w-6 items-center justify-center rounded-full text-black/40 transition-all duration-150 hover:bg-red-50 hover:text-red-500 active:scale-95"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-black/8 pt-4 flex flex-col gap-2 text-sm font-body">
              <div className="flex justify-between text-midnight/60">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-midnight/60">
                <span>Delivery fee</span>
                <span>${DELIVERY_FEE.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-midnight/60">
                <span>GST (5%)</span>
                <span>${gst.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-medium text-midnight">
                <span>Total</span>
                <span>${grandTotal.toFixed(2)} CAD</span>
              </div>
            </div>
          </div>

          {/* ── Delivery details ── */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="bg-gold/10 border-l-4 border-gold p-4 mb-4 rounded">
              <p className="text-sm font-body text-midnight/80">
                We currently deliver only within Nanaimo, BC.
              </p>
            </div>
            <h2 className="mb-4 text-lg font-medium text-midnight">
              Delivery details
            </h2>
            {showWelcome && (
              <p className="mb-4 flex flex-wrap items-center gap-x-2 text-sm font-body text-midnight/70">
                <span className="truncate">Welcome back, <span className="font-medium text-midnight">{returningName}</span></span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    clearSavedCustomer();
                    setForm({ name: "", email: "", phone: "", address: "" });
                    setAddressLine2("");
                    setErrors({});
                    setShowWelcome(false);
                  }}
                  className="text-forest underline underline-offset-2 hover:text-forest-light"
                >
                  Not you?
                </button>
              </p>
            )}
            <form onSubmit={(e) => e.preventDefault()} noValidate className="flex flex-col gap-4">
              <div className="flex flex-col gap-4">
                <Field label="Full name" htmlFor="name" error={errors.name}>
                  <input
                    id="name"
                    className="field-input"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Ada Okafor"
                  />
                </Field>
                <Field label="Email" htmlFor="email" error={errors.email}>
                  <input
                    id="email"
                    type="email"
                    className="field-input"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="ada@example.com"
                  />
                </Field>
                <Field label="Mobile number (for text updates)" htmlFor="phone" error={errors.phone}>
                  <input
                    id="phone"
                    type="tel"
                    className="field-input"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    placeholder="+1 (250) 000-0000"
                  />
                </Field>
                <Field label="Delivery address" htmlFor="address" error={errors.address}>
                  <AddressAutofill
                    accessToken={import.meta.env.VITE_MAPBOX_ACCESS_TOKEN}
                    options={{
                      country: "ca",
                      language: "en",
                      bbox: [NANAIMO_BBOX.minLng, NANAIMO_BBOX.minLat, NANAIMO_BBOX.maxLng, NANAIMO_BBOX.maxLat]
                    }}
                    onRetrieve={(response) => {
                      const feature = response.features[0];
                      const [lng, lat] = feature.geometry.coordinates;
                      set("address", feature.properties.full_address ?? feature.properties.place_formatted);
                      setDeliveryCoords({ lat, lng });
                      if (!isInDeliveryArea(lat, lng)) {
                        setErrors((e) => ({ ...e, address: "We only deliver within Nanaimo, BC. Please check your delivery address." }));
                      } else {
                        setErrors((e) => ({ ...e, address: undefined }));
                      }
                    }}
                  >
                    <input
                      id="address"
                      className="field-input"
                      autoComplete="address-line1"
                      value={form.address}
                      onChange={(e) => set("address", e.target.value)}
                      placeholder="123 Bowen Rd, Nanaimo, BC V9S 1G4"
                    />
                  </AddressAutofill>
                </Field>
                <Field label="Apartment / unit / suite (optional)" htmlFor="address2">
                  <input
                    id="address2"
                    className="field-input"
                    autoComplete="address-line2"
                    value={addressLine2}
                    onChange={(e) => setAddressLine2(e.target.value)}
                    placeholder="Unit 121"
                  />
                </Field>
                <Field label="Discount code (optional)" htmlFor="discountCode" error={discountError}>
                  <input
                    id="discountCode"
                    className="field-input"
                    value={discountCode}
                    onChange={(e) => {
                      setDiscountCode(e.target.value);
                      setDiscountError(null);
                    }}
                    placeholder="Enter code"
                  />
                </Field>
              </div>
            </form>

            <label
              htmlFor="rememberDetails"
              className="mt-4 flex cursor-pointer items-center gap-3 py-1 text-sm font-body text-midnight/80"
            >
              <input
                id="rememberDetails"
                type="checkbox"
                checked={rememberDetails}
                onChange={(e) => setRememberDetails(e.target.checked)}
                className="h-5 w-5 accent-forest"
              />
              <span>Remember my details for next time</span>
            </label>

            <div className="mt-6 space-y-3">
              <label className="flex items-start gap-2 text-sm font-body text-midnight/80">
                <input
                  type="checkbox"
                  checked={termsAgreed}
                  onChange={(e) => setTermsAgreed(e.target.checked)}
                  className="mt-0.5 accent-forest"
                />
                <span>
                  I agree to the{" "}
                  <Link
                    to="/terms-of-service"
                    target="_blank"
                    className="inline-flex items-center gap-1 text-forest hover:underline"
                  >
                    Terms of Service
                    <ExternalLink size={14} />
                  </Link>
                  {" "}and{" "}
                  <Link
                    to="/privacy-policy"
                    target="_blank"
                    className="inline-flex items-center gap-1 text-forest hover:underline"
                  >
                    Privacy Policy
                    <ExternalLink size={14} />
                  </Link>
                </span>
              </label>

              <label className="flex items-start gap-2 text-sm font-body text-midnight/80">
                <input
                  type="checkbox"
                  checked={serviceAreaConfirmed}
                  onChange={(e) => setServiceAreaConfirmed(e.target.checked)}
                  className="mt-0.5 accent-forest"
                />
                <span>I understand Fricaa Foods currently only delivers within Nanaimo, BC.</span>
              </label>

              <SmsConsentCheckbox checked={smsOptIn} onChange={(e) => setSmsOptIn(e.target.checked)} />
            </div>
          </div>

          {/* ── Verification ── */}
          <div ref={captchaRef} />

          {/* ── Payment ── */}
          {payError && (
            <p className="text-sm font-body text-red-600">{payError}</p>
          )}
          <button
            type="button"
            onClick={handlePay}
            disabled={!termsAgreed || !serviceAreaConfirmed || paying || !captchaToken}
            className="btn btn-primary w-full py-4 text-base disabled:opacity-50"
          >
            {paying ? "Redirecting to payment…" : `Pay $${grandTotal.toFixed(2)} CAD`}
          </button>

          <Link
            to="/menu"
            className="text-center text-sm font-body text-midnight/50 hover:text-midnight"
          >
            ← Back to menu
          </Link>
        </div>
      </div>
    </main>
  );
}