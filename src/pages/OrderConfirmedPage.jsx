import { useEffect } from "react";
import { Link } from "react-router";
import { CheckCircle } from "lucide-react";
import { useCart } from "../context/cartContext.js";

export function OrderConfirmedPage() {
  const { clearCart } = useCart();

  // Clear the cart as soon as Stripe redirects back with a successful session.
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-5 py-20">
      <div className="flex w-full max-w-[480px] flex-col items-center gap-5 rounded-2xl bg-white p-10 text-center shadow-sm">
        <CheckCircle size={64} className="text-forest" />
        <h1 className="text-2xl font-medium text-midnight">Order received!</h1>
        <p className="text-sm leading-relaxed font-body text-midnight/65">
          We'll send you a confirmation email shortly. Your food is being
          prepared — sit tight!
        </p>
        <Link to="/menu" className="btn btn-primary px-8">
          Back to menu
        </Link>
      </div>
    </main>
  );
}
