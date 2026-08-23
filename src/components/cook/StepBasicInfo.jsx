import { Field } from "./Field.jsx";
import { AddressAutofill } from "@mapbox/search-js-react"

export function StepBasicInfo({ form, update, errors = {} }) {
  return (
      <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4">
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
      </Field><AddressAutofill
        accessToken={import.meta.env.VITE_MAPBOX_ACCESS_TOKEN}
        options={{ country: "ca", language: "en" }}
        onRetrieve={(response) => {
          const feature = response.features[0]
          const [lng, lat] = feature.geometry.coordinates
          update("pickupLat", lat)
          update("pickupLng", lng)
        }}
      >
        <Field label="Pickup street address" htmlFor="pickupStreet" error={errors.pickupStreet}>
          <input
            id="pickupStreet"
            className="field-input"
            autoComplete="address-line1"
            value={form.pickupStreet}
            onChange={(e) => update("pickupStreet", e.target.value)}
            placeholder="123 Main St"
          />
        </Field>
      </AddressAutofill>

      {/* Mapbox's address search intentionally doesn't match on unit/apt
          numbers (most geocoders can't reliably index every unit in every
          building), so it's a separate field the cook fills in by hand
          after picking their street address. Combined into pickupStreet
          in BecomeCookPage.jsx's handleSubmit before it's sent to
          submit_vendor_application — no schema change needed for this. */}
      <Field label="Apartment / unit / suite (optional)" htmlFor="pickupUnit">
        <input
          id="pickupUnit"
          className="field-input"
          autoComplete="address-line2"
          value={form.pickupUnit || ""}
          onChange={(e) => update("pickupUnit", e.target.value)}
          placeholder="Unit 121"
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="City" htmlFor="pickupCity" error={errors.pickupCity}>
          <input
            id="pickupCity"
            className="field-input"
            autoComplete="address-level2"
            value={form.pickupCity}
            onChange={(e) => update("pickupCity", e.target.value)}
            placeholder="Nanaimo"
          />
        </Field>
        <Field label="Postal code" htmlFor="pickupPostalCode" error={errors.pickupPostalCode}>
          <input
            id="pickupPostalCode"
            className="field-input"
            autoComplete="postal-code"
            value={form.pickupPostalCode}
            onChange={(e) => update("pickupPostalCode", e.target.value)}
            placeholder="V9R 1A1"
          />
        </Field>
      </div>
    </form>
  );
}