import { ExternalLink } from "lucide-react";

export function StepReview({ form, update }) {
  const blocks = [
    {
  section: "Basic information",
  items: [
    { label: "Name", value: `${form.firstName} ${form.lastName}`.trim() },
    { label: "Email", value: form.email },
    { label: "Phone", value: form.phone },
    { label: "Pickup street", value: form.pickupStreet },
    { label: "Pickup city", value: form.pickupCity },
    { label: "Pickup postal code", value: form.pickupPostalCode },
  ],
},
   {
  section: "Kitchen details",
  items: [
    { label: "Cuisine", value: form.cuisineType },
    {
      label: "Dishes you can cook",
      value: Object.values(form.selectedDishes || {}).join(", "),
    },
    { label: "Food handler cert.", value: form.foodHandler },
  ],
},
    {
      section: "Availability",
      items: [
        { label: "Days", value: form.availableDays.join(", ") },
        { label: "Turnaround", value: form.turnaround },
        { label: "Min. order", value: form.minOrder ? `$${form.minOrder}` : "" },
        { label: "Own delivery", value: form.ownDelivery },
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <h2 className="mb-1 text-xl font-medium text-midnight">
        Review your application
      </h2>

      {blocks.map((block) => (
        <div key={block.section}>
          <p className="mb-2 text-xs font-medium font-heading uppercase tracking-wider text-midnight/40">
            {block.section}
          </p>
          <div className="overflow-hidden rounded-xl border border-black/9">
            {block.items.map((item, i) => (
              <div
                key={item.label}
                className={`flex justify-between px-4 py-2.5 text-sm font-body ${
                  i < block.items.length - 1 ? "border-b border-black/7" : ""
                }`}
              >
                <span className="text-midnight/50">{item.label}</span>
                <span className="font-medium text-midnight">
                  {item.value || "—"}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <label className="flex cursor-pointer items-start gap-3 text-[13px] font-body text-midnight/70">
        <input
          type="checkbox"
          checked={form.agreedToTerms}
          onChange={(e) => update("agreedToTerms", e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded accent-forest"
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
            <ExternalLink size={12} />
          </a>
          {" "}and understand that my application is subject to approval.
        </span>
      </label>

      <label className="flex cursor-pointer items-start gap-3 text-[13px] font-body text-midnight/70">
        <input
          type="checkbox"
          checked={form.privacyAgreed}
          onChange={(e) => update("privacyAgreed", e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded accent-forest"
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
            <ExternalLink size={12} />
          </a>
        </span>
      </label>

      <label className="flex cursor-pointer items-start gap-3 text-[13px] font-body text-midnight/70">
        <input
          type="checkbox"
          checked={form.ageConfirmed}
          onChange={(e) => update("ageConfirmed", e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded accent-forest"
        />
        I confirm I am 18 years of age or older.
      </label>
    </div>
  );
}
