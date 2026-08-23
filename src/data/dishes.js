// Placeholder dish data. Replace with a Supabase query once the backend is wired up.
// `emoji` + `color` drive the labelled image placeholders until real photography is added.

export const DISHES = [
  {
    id: 1,
    name: "Jollof Rice & Grilled Chicken",
    cook: "Dex Okonkwo",
    price: 18,
    prepTime: "45 min",
    tags: ["West African", "Rice dishes"],
    description:
      "Party-style Jollof rice slow-cooked over an open flame with seasoned grilled chicken thighs, fried plantain, and a side of coleslaw.",
    emoji: "🍚",
    color: "#c0392b",
    rating: 4.9,
    orders: 312,
  },
  {
    id: 2,
    name: "Egusi Soup & Pounded Yam",
    cook: "Amara Nwosu",
    price: 22,
    prepTime: "60 min",
    tags: ["West African", "Soups & stews"],
    description:
      "Rich melon-seed soup with leafy greens, stockfish, and goat meat served with smooth pounded yam.",
    emoji: "🥘",
    color: "#d4a017",
    rating: 4.8,
    orders: 198,
  },
  {
    id: 3,
    name: "Suya Beef Skewers",
    cook: "Dex Okonkwo",
    price: 16,
    prepTime: "30 min",
    tags: ["West African", "Grills"],
    description:
      "Spiced groundnut-rubbed beef skewers grilled to perfection. Served with sliced onions, tomatoes, and yaji pepper.",
    emoji: "🍢",
    color: "#922b21",
    rating: 4.7,
    orders: 256,
  },
  {
    id: 4,
    name: "Injera & Doro Tibs",
    cook: "Tigist Haile",
    price: 20,
    prepTime: "50 min",
    tags: ["East African"],
    description:
      "Ethiopian spongy sourdough flatbread served with sautéed chicken in berbere spice, caramelized onions, and Ethiopian butter.",
    emoji: "🫓",
    color: "#6e2f1a",
    rating: 4.9,
    orders: 144,
  },
  {
    id: 5,
    name: "Groundnut Soup & Eba",
    cook: "Adaeze Ibe",
    price: 19,
    prepTime: "55 min",
    tags: ["West African", "Soups & stews"],
    description:
      "Creamy peanut-based soup with smoked fish, palm oil, and fragrant spices, served with cassava fufu (eba).",
    emoji: "🥜",
    color: "#7d6608",
    rating: 4.6,
    orders: 87,
  },
  {
    id: 6,
    name: "Pepper Soup",
    cook: "Dex Okonkwo",
    price: 14,
    prepTime: "35 min",
    tags: ["West African", "Soups & stews"],
    description:
      "Warming Nigerian pepper soup with goat meat, native spices, and fresh herbs. Light yet deeply flavourful.",
    emoji: "🍲",
    color: "#b7770d",
    rating: 4.7,
    orders: 203,
  },
];

export const DISH_OF_WEEK = DISHES[0];

// 15% off the dish of the week, as per the brand spec.
export const DOTW_DISCOUNT = 0.15;

export const MENU_FILTERS = [
  "All dishes",
  "West African",
  "East African",
  "Soups & stews",
  "Rice dishes",
  "Grills",
  "Vegetarian",
];
