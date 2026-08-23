import { useState } from "react";
import { Link } from "react-router";
import { Clock, ArrowUpRight } from "lucide-react";
import { FoodImage } from "../FoodImage.jsx";

export function FeaturedCard({ dish }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to="/menu"
      className="group block overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-200 hover:shadow-xl hover:-translate-y-1 active:scale-95"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative h-56 overflow-hidden">
        <FoodImage dish={dish} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
        {hovered && (
          <div className="absolute inset-0 flex items-center justify-center bg-forest/80 transition-opacity duration-150">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium font-heading text-gold">
                View menu
              </span>
              <ArrowUpRight size={16} className="text-gold transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-3 p-5">
        <div>
          <h3 className="text-base font-medium leading-snug text-midnight group-hover:text-forest transition-colors">
            {dish.name}
          </h3>
          {dish.cook && (
            <p className="text-xs font-body text-midnight/50 mt-1">By {dish.cook}</p>
          )}
        </div>
        <div className="flex items-center justify-between pt-1">
          {dish.prepTime ? (
            <div className="flex items-center gap-1.5 text-xs font-body text-midnight/60">
              <Clock size={14} />
              <span>{dish.prepTime}</span>
            </div>
          ) : (
            <span />
          )}
          <span className="text-base font-medium font-heading text-forest">
            ${dish.price.toFixed(2)}
          </span>
        </div>
      </div>
    </Link>
  );
}
