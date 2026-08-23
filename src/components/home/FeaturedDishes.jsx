import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import { useFood } from "../../hooks/useFood.js";
import { normaliseDish } from "../../lib/normaliseDish.js";
import { FeaturedCard } from "./FeaturedCard.jsx";
import LoadingSpinner from "../loadingSpinner.jsx";

export function FeaturedDishes() {
  const { dishes: raw, loading } = useFood();
  const dishes = raw.slice(0, 3).map(normaliseDish);

  return (
    <section className="bg-cream px-5 py-24 md:py-32 md:px-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-16">
          <h2 className="mb-4 text-5xl md:text-6xl font-medium text-midnight font-heading">
            Popular right now
          </h2>
          <p className="text-lg text-midnight/60 font-body max-w-xl">
            Discover the dishes our customers are loving this week
          </p>
        </div>

        {loading ? (
          <LoadingSpinner message="Loading dishes…" />
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
            {dishes.map((dish) => (
              <FeaturedCard key={dish.id} dish={dish} />
            ))}
          </div>
        )}

        <div className="mt-16 flex justify-center">
          <Link
            to="/menu"
            className="flex items-center gap-2 text-lg font-medium font-heading text-forest transition-all duration-150 hover:gap-3 group"
          >
            See full menu <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
