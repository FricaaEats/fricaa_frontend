import { DAYS, TURNAROUND_OPTIONS } from "../../data/content.js";
import { Field } from "./Field.jsx";
import { YesNoToggle } from "./YesNoToggle.jsx";

export function StepAvailability({ form, update, onToggleDay, errors = {} }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="mb-1 text-xl font-medium text-midnight">Availability</h2>

      <div>
        <span className="field-label">Available days</span>
        <div className="flex flex-wrap gap-2">
          {DAYS.map((day) => {
            const active = form.availableDays.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => onToggleDay(day)}
                aria-pressed={active}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium font-heading transition-all duration-150 ${
                  active
                    ? "border-forest bg-forest text-white"
                    : "border-black/15 bg-white text-midnight/65"
                }`}
              >
                {day.slice(0, 3)}
              </button>
            );
          })}
        </div>
        {errors.availableDays && (
          <p role="alert" className="text-xs font-body text-red-600 mt-1">
            {errors.availableDays}
          </p>
        )}
      </div>

      <Field label="Turnaround time" htmlFor="turnaround" error={errors.turnaround}>
        <select
          id="turnaround"
          className="field-input appearance-none"
          value={form.turnaround}
          onChange={(e) => update("turnaround", e.target.value)}
        >
          <option value="">Select…</option>
          {TURNAROUND_OPTIONS.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </Field>

      <Field label="Minimum order value ($)" htmlFor="minOrder" error={errors.minOrder}>
        <input
          id="minOrder"
          type="number"
          min={0}
          className="field-input"
          value={form.minOrder}
          onChange={(e) => update("minOrder", e.target.value)}
          placeholder="e.g. 20"
        />
      </Field>

      <YesNoToggle
        label="Do you offer your own delivery?"
        value={form.ownDelivery}
        onChange={(v) => update("ownDelivery", v)}
      />
    </div>
  );
}
