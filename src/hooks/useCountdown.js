import { useState, useEffect } from "react";

// Counts down to the next Monday at 00:00 — when the "Dish of the Week" resets.
export function useCountdown() {
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    function calc() {
      const now = new Date();
      const next = new Date(now);
      next.setDate(now.getDate() + ((1 - now.getDay() + 7) % 7 || 7));
      next.setHours(0, 0, 0, 0);
      const diff = Math.max(0, next.getTime() - now.getTime());
      setTimeLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    }
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, []);

  return timeLeft;
}
