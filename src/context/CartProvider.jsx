import { useState, useMemo, useCallback, useEffect } from "react";
import { CartContext } from "./cartContext.js";

const STORAGE_KEY = "fricaa-cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage quota exceeded or private-browsing restriction — silently ignore.
    }
  }, [items]);

  const addToCart = useCallback((dish, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.dish.id === dish.id);
      if (existing) {
        return prev.map((i) =>
          i.dish.id === dish.id ? { ...i, qty: i.qty + qty } : i,
        );
      }
      return [...prev, { dish, qty }];
    });
  }, []);

  const removeFromCart = useCallback((dishId) => {
    setItems((prev) => prev.filter((i) => i.dish.id !== dishId));
  }, []);

  const decrementQuantity = useCallback((dishId) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.dish.id === dishId ? { ...i, qty: i.qty - 1 } : i,
        )
        .filter((i) => i.qty > 0),
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const total = items.reduce((sum, i) => sum + i.dish.price * i.qty, 0);
    return { items, addToCart, removeFromCart, decrementQuantity, clearCart, count, total };
  }, [items, addToCart, removeFromCart, decrementQuantity, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
