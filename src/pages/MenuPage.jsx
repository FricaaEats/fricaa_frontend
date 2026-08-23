import { useState } from "react";
import { useFood } from "../hooks/useFood.js";
import { useDishOfWeek } from "../hooks/useDishOfWeek.js";
import { useClassifications } from "../hooks/useClassifications.js";
import { normaliseDish } from "../lib/normaliseDish.js";
import { MenuFilters } from "../components/menu/MenuFilters.jsx";
import { MenuDishOfWeek } from "../components/menu/MenuDishOfWeek.jsx";
import { MenuCard } from "../components/menu/MenuCard.jsx";
import { DishModal } from "../components/menu/DishModal.jsx";
import { CartBar } from "../components/menu/CartBar.jsx";
import LoadingSpinner from "../components/loadingSpinner.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

export function MenuPage() {
  const [activeClassificationId, setActiveClassificationId] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedDish, setSelectedDish] = useState(null);

  const { classifications } = useClassifications();
  const { dish: rawDotw } = useDishOfWeek();
  const dotw = normaliseDish(rawDotw);

  const { dishes: rawDishes, loading, error } = useFood({
    classificationId: activeClassificationId,
    search,
  });
  const dishes = rawDishes.map(normaliseDish);

  const activeLabel =
    classifications.find((c) => c.id === activeClassificationId)?.name ??
    "All dishes";

  return (
    <main className="min-h-screen bg-cream">
      <MenuFilters
        search={search}
        onSearch={setSearch}
        activeId={activeClassificationId}
        onFilter={setActiveClassificationId}
        classifications={classifications}
      />

      <div className="px-5 py-10 md:px-20">
        <div className="mx-auto max-w-[1280px]">
          <MenuDishOfWeek dish={dotw} />

          <h2 className="mb-6 text-2xl font-medium text-midnight">
            {activeLabel}
          </h2>

          {loading ? (
            <LoadingSpinner message="Loading dishes…" />
          ) : error ? (
            <ErrorMessage message="Could not load dishes. Please try again." />
          ) : dishes.length === 0 ? (
            <div className="py-16 text-center font-body text-midnight/40">
              No dishes match your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {dishes.map((dish) => (
                <MenuCard key={dish.id} dish={dish} onOpen={setSelectedDish} />
              ))}
            </div>
          )}
        </div>
      </div>

      <CartBar />

      {selectedDish && (
        <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
      )}
    </main>
  );
}
