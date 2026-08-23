import { Star } from "lucide-react";

const GOLD = "#e8b400";

// Returns null when rating is null/undefined so callers don't need to guard.
export function Stars({ rating, showValue = true }) {
  if (rating == null) return null;

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={14}
          fill={i <= Math.round(rating) ? GOLD : "none"}
          color={GOLD}
        />
      ))}
      {showValue && (
        <span className="ml-1 text-xs font-medium text-midnight font-body">
          {rating}
        </span>
      )}
    </div>
  );
}
