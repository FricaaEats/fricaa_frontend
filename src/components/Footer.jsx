import { Link } from "react-router";
import { FOOTER_LINKS } from "../data/content.js";

export function Footer() {
  return (
    <footer className="flex min-h-20 items-center bg-midnight px-5 py-4 md:px-20">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center justify-between gap-3 md:flex-row">
        <span className="text-base font-medium font-heading text-gold">
          Fricaa Foods
        </span>
        <nav className="flex flex-wrap items-center justify-center gap-5">
          {FOOTER_LINKS.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="text-sm font-body text-white/50 transition-colors duration-150 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <span className="text-xs font-body text-white/30">
          © 2025 Fricaa Foods
        </span>
      </div>
    </footer>
  );
}
