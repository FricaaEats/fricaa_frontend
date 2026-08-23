export function YesNoToggle({ label, value, onChange }) {
  return (
    <div>
      <span className="field-label">{label}</span>
      <div className="flex gap-3">
        {["Yes", "No"].map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              aria-pressed={active}
              className={`flex-1 rounded-lg border py-2.5 text-sm font-medium font-heading transition-all duration-150 hover:opacity-90 ${
                active
                  ? "border-forest bg-forest text-white"
                  : "border-black/15 bg-white text-midnight/70"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
