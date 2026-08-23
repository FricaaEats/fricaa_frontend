import { Trophy } from "lucide-react";
import { useDishOfWeek } from "../../hooks/useDishOfWeek.js";
import { normaliseDish } from "../../lib/normaliseDish.js";
import { DOTW_DISCOUNT } from "../../data/dishes.js";
import { FoodImage } from "../FoodImage.jsx";
import { Stars } from "../Stars.jsx";
import { CountdownBadge } from "../CountdownBadge.jsx";
import LoadingSpinner from "../loadingSpinner.jsx";
import { useCart } from "../../context/cartContext.js";

export function DishOfTheWeek() {
  const { addToCart } = useCart();
  const { dish: raw, loading, error } = useDishOfWeek();

  if (loading) {
    return (
      <section className="bg-cream px-5 py-20 md:px-20">
        <LoadingSpinner message="Loading dish of the week…" />
      </section>
    );
  }

  if (error || !raw) return null;

  const dish = normaliseDish(raw);
  const discounted = (dish.price * (1 - DOTW_DISCOUNT)).toFixed(2);

  return (
    <section className="bg-white px-5 py-24 md:py-32 md:px-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Featured image */}
          <div>
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <FoodImage dish={dish} className="w-full aspect-square object-cover" />
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <Trophy size={22} className="text-gold" />
              <span className="text-sm font-medium font-heading uppercase tracking-wider text-gold">
                Dish of the Week
              </span>
            </div>

            <div>
              <h2 className="text-5xl md:text-6xl font-medium leading-tight text-midnight font-heading mb-3">
                {dish.name}
              </h2>
              {dish.cook && (
                <p className="text-lg font-body text-midnight/60">
                  By <strong className="text-forest">{dish.cook}</strong>
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {dish.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-forest/10 px-4 py-2 text-xs font-medium font-body text-forest"
                >
                  {t}
                </span>
              ))}
            </div>

            <p className="text-lg leading-relaxed font-body text-midnight/70">
              {dish.description}
            </p>

            <div>
              <Stars rating={dish.rating} />
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-5xl font-medium text-forest font-heading">
                ${discounted}
              </span>
              <span className="text-base font-body text-midnight/40 line-through">
                ${dish.price.toFixed(2)}
              </span>
              <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-medium text-[#7a5f00]">
                Save 15%
              </span>
            </div>

            <CountdownBadge />

            <button
              type="button"
              onClick={() => addToCart(dish)}
              className="btn btn-primary w-fit px-8 py-3.5 text-base"
            >
              Order this dish
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
