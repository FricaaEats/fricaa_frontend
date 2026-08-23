import { useState } from "react";
import { CUISINES } from "../../data/content.js";
import { Field } from "./Field.jsx";
import { YesNoToggle } from "./YesNoToggle.jsx";
import { useFood } from "../../hooks/useFood.js";

export function StepKitchen({ form, update }) {
  const [search, setSearch] = useState("");
  const { dishes: menu, loading, error } = useFood();

  const selected = form.selectedDishes || {};

  function toggleDish(id, name) {
    const next = { ...selected };
    if (next[id]) {
      delete next[id];
    } else {
      next[id] = name;
    }
    update("selectedDishes", next);
  }

  let visibleDishes = menu;
  if (search.trim()) {
    try {
      const re = new RegExp(search, "i");
      visibleDishes = menu.filter((d) => re.test(d.name));
    } catch {
      // Invalid regex (unbalanced group, stray "(", etc.) — fall back to a plain
      // substring match instead of showing a broken/empty list.
      const term = search.toLowerCase();
      visibleDishes = menu.filter((d) => d.name.toLowerCase().includes(term));
    }
  }

  const selectedCount = Object.keys(selected).length;

  return (
    <div className="flex flex-col gap-4">
      <h2 className="mb-1 text-xl font-medium text-midnight">Kitchen details</h2>

      <Field label="Cuisine type" htmlFor="cuisineType">
        <select
          id="cuisineType"
          className="field-input appearance-none"
          value={form.cuisineType}
          onChange={(e) => update("cuisineType", e.target.value)}
        >
          <option value="">Select cuisine…</option>
          {CUISINES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </Field>

      <div>
        <span className="field-label">Which dishes can you cook?</span>

        <input
          className="field-input mb-2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search dishes…"
          aria-label="Search dishes"
        />

        {loading && (
          <p className="text-xs font-body text-midnight/55">Loading menu…</p>
        )}
        {error && (
          <p className="text-xs font-body text-red-600">
            Couldn't load the menu. Please refresh and try again.
          </p>
        )}

        {!loading && !error && (
          <div className="flex max-h-64 flex-col overflow-y-auto rounded border border-black/15 divide-y divide-black/10">
            {visibleDishes.length === 0 && (
              <p className="p-3 text-xs font-body text-midnight/55">
                No dishes match "{search}".
              </p>
            )}
            {visibleDishes.map((dish) => (
              <label
                key={dish.id}
                className="flex cursor-pointer items-center gap-3 px-3 py-2 transition hover:bg-neutral-50"
              >
                <input
                  type="checkbox"
                  checked={Boolean(selected[dish.id])}
                  onChange={() => toggleDish(dish.id, dish.name)}
                  className="accent-forest"
                />
                <span className="font-body text-sm text-midnight">{dish.name}</span>
              </label>
            ))}
          </div>
        )}

        <p className="mt-2 text-xs font-body text-midnight/55">
          {selectedCount} dish{selectedCount === 1 ? "" : "es"} selected
        </p>
      </div>

      <div>
        <YesNoToggle
          label="Do you hold a food handler certificate?"
          value={form.foodHandler}
          onChange={(v) => update("foodHandler", v)}
        />
        {form.foodHandler === "No" && (
          <p className="mt-2 text-xs leading-relaxed font-body text-midnight/55">
            You'll need to complete the BC food handler certification before
            listing dishes.{" "}
            <a
              href="https://www2.gov.bc.ca/gov/content/health/keeping-bc-healthy-safe/food-safety"
              target="_blank"
              rel="noopener noreferrer"
              className="text-forest underline"
            >
              Get certified →
            </a>
          </p>
        )}
      </div>
    </div>
  );
}