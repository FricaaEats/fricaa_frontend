import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../data/content.js";
import { useCart } from "../context/cartContext.js";

const linkClass = ({ isActive }) =>
  [
    "border-b-2 pb-[3px] text-sm font-body whitespace-nowrap transition-opacity duration-150 hover:opacity-100",
    isActive ? "border-gold text-white opacity-100" : "border-transparent text-white opacity-75",
  ].join(" ");

export function Navbar() {
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 h-16 w-full bg-forest transition-all duration-200 ${
        scrolled ? "border-b border-white/15" : ""
      }`}
    >
      <div className="mx-auto flex h-full items-center justify-between px-5 md:px-12">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="shrink-0 text-xl font-medium font-heading tracking-tight text-gold"
        >
          Fricaa Foods
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/menu" className="btn btn-secondary px-5 py-2.5">
            {count > 0 && (
              <span className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-forest text-[11px] font-semibold text-gold">
                {count}
              </span>
            )}
            Order Now
          </Link>
        </nav>

        {/* Mobile: Order Now stays visible + hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          <Link to="/menu" className="btn btn-secondary px-4 py-2 text-[13px]">
            Order Now
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="p-1 text-white"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="flex flex-col border-t border-white/10 bg-forest md:hidden">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block border-b border-white/10 px-5 py-3.5 text-[15px] font-body ${
                  isActive ? "text-gold" : "text-white/85"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
