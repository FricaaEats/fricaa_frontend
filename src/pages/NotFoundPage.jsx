import { Link } from "react-router";
import { ChefHat } from "lucide-react";

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-cream px-5 py-20 text-center">
      <div className="relative">
        <p className="text-9xl font-heading font-bold text-forest/15">404</p>
        <ChefHat className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-gold/40" />
      </div>

      <div className="flex flex-col gap-3 max-w-md">
        <h1 className="text-3xl font-heading font-semibold text-midnight">
          Oops! Recipe not found
        </h1>
        <p className="font-body text-midnight/60">
          This dish isn't on our menu, but plenty of delicious ones are waiting for you.
        </p>
      </div>

      <Link to="/menu" className="btn btn-primary mt-4">
        Back to menu
      </Link>
    </main>
  );
}
