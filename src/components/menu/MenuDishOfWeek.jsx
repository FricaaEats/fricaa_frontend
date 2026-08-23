import { Trophy } from "lucide-react";
import { DOTW_DISCOUNT } from "../../data/dishes.js";
import { FoodImage } from "../FoodImage.jsx";
import { Stars } from "../Stars.jsx";
import { CountdownBadge } from "../CountdownBadge.jsx";
import { useCart } from "../../context/cartContext.js";

// `dish` is a normalised dish object passed down from MenuPage.
export function MenuDishOfWeek({ dish }) {
  const { addToCart } = useCart();
  if (!dish) return null;

  const discounted = (dish.price * (1 - DOTW_DISCOUNT)).toFixed(2);

  return (
    <div className="mb-12 overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-2/5">
          <FoodImage
            dish={dish}
            className="h-full w-full"
            style={{ minHeight: 260 }}
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-7">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Trophy size={16} className="text-gold" />
              <span className="text-xs font-medium font-heading uppercase tracking-wider text-gold">
                Dish of the Week
              </span>
            </div>
            <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-xs font-medium text-[#7a5f00]">
              Save 15%
            </span>
          </div>
          <CountdownBadge />
          <h2 className="text-xl font-medium text-midnight">{dish.name}</h2>
          <p className="text-sm font-body text-midnight/55">{dish.description}</p>
          <div className="flex items-center gap-4 text-xs font-body">
            <Stars rating={dish.rating} />
            {dish.orders != null && (
              <span className="text-midnight/45">{dish.orders} orders</span>
            )}
          </div>
          <div className="mt-1 flex items-center gap-3">
            <span className="text-base font-body text-midnight/35 line-through">
              ${dish.price.toFixed(2)}
            </span>
            <span className="text-2xl font-medium text-forest">${discounted}</span>
          </div>
          <button
            type="button"
            onClick={() => addToCart(dish)}
            className="btn btn-primary mt-1 self-start px-5 py-2.5"
          >
            Order now
          </button>
        </div>
      </div>
    </div>
  );
}
