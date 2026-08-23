import { DollarSign, Calendar, Home, ChefHat } from "lucide-react";

const CHIPS = [
  { Icon: DollarSign, label: "Earn per order" },
  { Icon: Calendar, label: "Your schedule" },
  { Icon: Home, label: "Cook from home" },
];

export function CookHero() {
  return (
    <section className="bg-forest px-5 py-16 md:px-20">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-10 md:flex-row">
        <div className="flex-1">
          <h1 className="mb-5 text-4xl font-medium leading-tight text-gold md:text-5xl">
            Cook with Fricaa.
            <br />
            Earn doing what you love.
          </h1>
          <div className="flex flex-wrap gap-3">
            {CHIPS.map(({ Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium font-heading text-white"
              >
                <Icon size={14} /> {label}
              </div>
            ))}
          </div>
        </div>
        <div className="flex h-50 w-70 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white/10">
          <div className="text-center">
            <ChefHat size={56} className="mx-auto text-gold" />
            <p className="mt-2 text-sm font-body text-white/75">
              Join our community of home chefs
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
