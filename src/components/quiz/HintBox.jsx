import { useState } from "react";

// Free hint: no penalty, no server call. Remounted per question, so it resets
// to collapsed whenever the question changes.
export function HintBox({ hint }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="self-start text-sm font-body text-forest hover:underline"
      >
        {open ? "Hide hint" : "Need a hint?"}
      </button>
      {open && (
        <p className="rounded-lg border-l-4 border-gold bg-gold/10 p-3 text-sm font-body text-midnight/80">
          {hint}
        </p>
      )}
    </div>
  );
}
