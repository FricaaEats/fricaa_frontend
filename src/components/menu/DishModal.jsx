import { useState, useEffect } from "react";
import { X, Plus, Minus } from "lucide-react";
import { FoodImage } from "../FoodImage.jsx";
import { useCart } from "../../context/cartContext.js";
import { useBusinessHours } from "../../hooks/useBusinessHours.js";

export function DishModal({ dish, onClose }) {
  const { addToCart } = useCart();
  const { isOpen, message } = useBusinessHours();
  const [qty, setQty] = useState(1);

  // Reset quantity whenever a different dish is opened.
  useEffect(() => {
    setQty(1);
  }, [dish]);

  // Close on Escape.
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const lineTotal = (dish.price * qty).toFixed(2);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 md:items-center md:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dish-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-white transition-all duration-300 md:max-w-xl md:rounded-2xl"
      >
        <div className="relative h-55">
          <FoodImage
            dish={dish}
            className="h-full w-full"
            style={{ height: 220 }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md transition-all duration-150 hover:bg-white/90"
          >
            <X size={16} className="text-midnight" />
          </button>
        </div>
        <div className="flex flex-col gap-4 p-6">
          <div>
            <h2
              id="dish-modal-title"
              className="text-xl font-medium text-midnight"
            >
              {dish.name}
            </h2>
            {dish.cook && (
              <p className="mt-0.5 text-sm font-body text-midnight/50">
                By {dish.cook}
              </p>
            )}
          </div>
          <p className="text-sm leading-relaxed font-body text-midnight/70">
            {dish.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {dish.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-forest/10 px-3 py-1 text-xs font-body text-forest"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 transition-all duration-150 hover:bg-neutral-50 active:scale-95"
              >
                <Minus size={14} />
              </button>
              <span className="w-6 text-center font-medium font-heading" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 transition-all duration-150 hover:bg-neutral-50 active:scale-95"
              >
                <Plus size={14} />
              </button>
            </div>
            <span className="text-xl font-medium text-forest">${lineTotal}</span>
          </div>

          {!isOpen && (
            <p className="text-center font-body text-sm text-midnight/60">
              {message}
            </p>
          )}

          <button
            type="button"
            onClick={() => {
              if (!isOpen) return;
              addToCart(dish, qty);
              onClose();
            }}
            disabled={!isOpen}
            className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isOpen ? `Add to cart — $${lineTotal}` : "Ordering is closed right now"}
          </button>
        </div>
      </div>
    </div>
  );
}