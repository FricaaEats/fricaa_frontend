import { COOK_FORM_STEPS } from "../../data/content.js";

export function ProgressBar({ step }) {
  return (
    <div className="mb-8">
      <div className="mb-2 flex justify-between">
        {COOK_FORM_STEPS.map((label, i) => {
          const n = i + 1;
          const color =
            step > n
              ? "text-forest"
              : step === n
                ? "text-midnight"
                : "text-midnight/35";
          return (
            <span key={label} className={`text-xs font-medium font-heading ${color}`}>
              {label}
            </span>
          );
        })}
      </div>
      <div className="h-1.5 rounded-full bg-black/10">
        <div
          className="h-full rounded-full bg-forest transition-all duration-300"
          style={{ width: `${(step / COOK_FORM_STEPS.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
