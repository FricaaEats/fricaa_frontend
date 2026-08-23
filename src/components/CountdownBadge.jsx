import { useCountdown } from "../hooks/useCountdown.js";

const pad = (n) => String(n).padStart(2, "0");

export function CountdownBadge() {
  const { d, h, m, s } = useCountdown();
  return (
    <div className="flex items-center gap-1 text-xs font-body">
      <span className="opacity-70">Resets Monday —</span>
      <span className="font-medium tabular-nums">
        {d}d {pad(h)}h {pad(m)}m {pad(s)}s
      </span>
    </div>
  );
}
