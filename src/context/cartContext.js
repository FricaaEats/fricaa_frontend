import { createContext, useContext } from "react";

export const CartContext = createContext(null);

// Convenience hook so components don't import useContext + CartContext everywhere.
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
