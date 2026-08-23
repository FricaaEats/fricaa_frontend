import { Link } from "react-router";
import { useCart } from "../../context/cartContext.js";
import { useBusinessHours } from "../../hooks/useBusinessHours.js";

// Sticky bottom bar — only rendered when the cart has items.
export function CartBar() {
  const { count, total } = useCart();
  const { isOpen, message } = useBusinessHours();

  if (count === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-forest px-5 py-4 shadow-[0_-4px_16px_rgba(0,0,0,0.15)] md:px-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gold text-xs font-medium text-forest">
            {count}
          </div>
          <span className="text-sm font-body text-white/85">
            {count} item{count !== 1 ? "s" : ""} in cart
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-base font-medium font-heading text-white">
            ${total.toFixed(2)}
          </span>
          {isOpen ? (
            <Link to="/checkout" className="btn btn-secondary px-5 py-2">
              Go to checkout
            </Link>
          ) : (
            <span className="text-right font-body text-xs text-white/80 max-w-[160px]">
              {message}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}