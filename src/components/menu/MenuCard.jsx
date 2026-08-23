import { Clock, Plus } from "lucide-react";
import { FoodImage } from "../FoodImage.jsx";
import { useCart } from "../../context/cartContext.js";
import { useBusinessHours } from "../../hooks/useBusinessHours.js";

export function MenuCard({ dish, onOpen }) {
  const { addToCart } = useCart();
  const { isOpen } = useBusinessHours();

  function handleKeyDown(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen(dish);
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(dish)}
      onKeyDown={handleKeyDown}
      aria-label={`View ${dish.name}`}
      className="flex cursor-pointer flex-col overflow-hidden rounded-xl border border-black/7 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/50 sm:flex-row"
    >
      <div className="shrink-0 sm:w-44">
        <FoodImage
          dish={dish}
          className="h-full w-full"
          style={{ minHeight: 140 }}
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-1.5 p-4">
        <div>
          <h3 className="text-sm font-medium leading-snug text-midnight">
            {dish.name}
          </h3>
          {dish.cook && (
            <p className="mt-0.5 text-xs font-body text-midnight/50">
              By {dish.cook}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {dish.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-forest/10 px-2.5 py-0.5 text-xs font-body text-forest"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-1 flex items-center justify-between">
          {dish.prepTime ? (
            <div className="flex items-center gap-1 text-xs font-body text-midnight/45">
              <Clock size={11} />
              <span>{dish.prepTime}</span>
            </div>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium font-heading text-forest">
              ${dish.price.toFixed(2)}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (isOpen) addToCart(dish);
              }}
              disabled={!isOpen}
              aria-label={
                isOpen ? `Add ${dish.name} to order` : "Ordering is currently closed"
              }
              className="flex h-7 w-7 items-center justify-center rounded-full bg-forest transition-all duration-150 hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:opacity-40"
            >
              <Plus size={14} color="white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}