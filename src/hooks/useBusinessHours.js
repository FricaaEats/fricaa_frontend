import { useState, useEffect } from "react";
import { BUSINESS_HOURS, FORCE_CLOSED, FORCE_CLOSED_MESSAGE } from "../data/businessHours.js";

function formatHour(h) {
  if (h === null || h === undefined) return "";
  const period = h >= 12 ? "pm" : "am";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}${period}`;
}

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function computeStatus() {
  if (FORCE_CLOSED) {
    return {
      isOpen: false,
      message: FORCE_CLOSED_MESSAGE || "We're closed right now. Check back soon!",
    };
  }

  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours() + now.getMinutes() / 60;
  const today = BUSINESS_HOURS[day];

  if (today && today.open !== null && hour >= today.open && hour < today.close) {
    return {
      isOpen: true,
      message: `Open now — closes at ${formatHour(today.close)}`,
    };
  }

  // Find the next day (starting today) that has hours, to build a
  // "back at X" message.
  for (let i = 0; i < 7; i++) {
    const checkDay = (day + i) % 7;
    const schedule = BUSINESS_HOURS[checkDay];
    if (!schedule || schedule.open === null) continue;

    // If it's today but we're past closing, skip to the next day.
    if (i === 0 && hour >= schedule.close) continue;

    const label = i === 0 ? "today" : i === 1 ? "tomorrow" : DAY_NAMES[checkDay];
    return {
      isOpen: false,
      message: `We're closed right now — back ${label} at ${formatHour(schedule.open)}`,
    };
  }

  return { isOpen: false, message: "We're closed right now. Check back soon!" };
}

export function useBusinessHours() {
  const [status, setStatus] = useState(computeStatus);

  useEffect(() => {
    const interval = setInterval(() => setStatus(computeStatus()), 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return status; // { isOpen: boolean, message: string }
}