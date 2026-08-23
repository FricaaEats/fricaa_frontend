// Maps a raw Supabase food row (with joined classification + region_of_origin)
// into the shape the existing card/modal components expect.
// Update here if the DB schema changes — card components should not need to change.

export function normaliseDish(raw) {
  if (!raw) return null;
  return {
    id: raw.id,
    name: raw.name,
    description: raw.description ?? "",
    price: Number(raw.price),
    ingredients: raw.ingredients ?? "",
    img_url: raw.img_url ?? null,
    // tags: classification name + region name, both optional
    tags: [
      raw.classification?.name,
      raw.region_of_origin?.name,
    ].filter(Boolean),
    prepTime: raw.prep_time_mins ? `${raw.prep_time_mins} min` : null,
    is_dish_of_week: raw.is_dish_of_week ?? false,
    available: raw.available ?? true,
    // cook comes via vendor_menu — not in the food row.
    // Components render "By {dish.cook}" only when this is non-null.
    cook: null,
    // rating and orders derive from reviews/order counts — not stored on food yet.
    // Pass null; Stars and order-count displays hide themselves when null.
    rating: null,
    orders: null,
  };
}
