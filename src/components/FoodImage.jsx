// Renders either a real food photo (when dish.img_url is set) or a branded
// placeholder. The placeholder keeps the layout stable until photography is added.
// Call sites pass (dish, className, style) — nothing else needs to change.
export function FoodImage({ dish, className = "", style = {} }) {
  if (dish?.img_url) {
    return (
      <img
        src={dish.img_url}
        alt={dish.name}
        className={`object-cover ${className}`}
        style={style}
      />
    );
  }

  // Branded placeholder using forest/gold palette — no emoji or color dependency.
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-forest/8 ${className}`}
      style={style}
      role="img"
      aria-label={dish?.name ?? "Food item"}
    >
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="20" fill="#1a6b2f" fillOpacity="0.15" />
        <path
          d="M16 28c0-4.4 3.6-8 8-8s8 3.6 8 8"
          stroke="#1a6b2f"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="18" r="3" fill="#e8b400" />
      </svg>
      <span className="px-3 text-center text-xs font-medium font-body leading-tight text-forest">
        {dish?.name}
      </span>
    </div>
  );
}
