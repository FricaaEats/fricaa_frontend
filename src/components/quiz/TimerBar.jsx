import { useEffect, useRef, useState } from "react";

const QUESTION_SECONDS = 60;

// Counts down from the server's secondsLeft. The deadline is fixed on mount and
// compared to Date.now() every 250 ms, so a background tab does not drift.
export function TimerBar({ secondsLeft, running, onExpire }) {
  const [deadline] = useState(() => Date.now() + secondsLeft * 1000);
  const [left, setLeft] = useState(secondsLeft);
  const firedRef = useRef(false);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  });

  useEffect(() => {
    if (!running) return;

    function tick() {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setLeft(remaining);
      if (remaining <= 0 && !firedRef.current) {
        // Auto-submit once. Running out counts as a wrong answer.
        firedRef.current = true;
        onExpireRef.current?.();
      }
    }

    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [running, deadline]);

  const pct = Math.max(0, Math.min(100, (left / QUESTION_SECONDS) * 100));
  const urgent = left < 10;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-sm font-body text-midnight/60">
        <span>Time left</span>
        <span className="font-medium tabular-nums text-midnight">{left}s</span>
      </div>
      <div
        role="progressbar"
        aria-label="Time left for this question"
        aria-valuemin={0}
        aria-valuemax={QUESTION_SECONDS}
        aria-valuenow={left}
        className="h-2 w-full overflow-hidden rounded-full bg-black/10"
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${urgent ? "bg-gold" : "bg-forest"}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
