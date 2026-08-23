import { useBusinessHours } from "../hooks/useBusinessHours.js";

export function ClosedBanner() {
  const { isOpen, message } = useBusinessHours();
  if (isOpen) return null;

  return (
    <div className="w-full bg-gold/90 px-4 py-2.5 text-center font-body text-sm text-midnight">
      🕒 {message} — feel free to browse the menu..
    </div>
  );
}