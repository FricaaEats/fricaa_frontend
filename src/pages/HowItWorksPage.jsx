import { Fragment } from "react";
import { Link } from "react-router";
import { Search, ShoppingCart, Home, ArrowRight } from "lucide-react";
import { HowStepCard } from "../components/howitworks/HowStepCard.jsx";

const STEPS = [
  {
    Icon: Search,
    title: "Browse the menu",
    desc: "Explore a rotating selection of authentic African home-cooked dishes. Filter by cuisine, dietary needs, or cook. New dishes added weekly.",
    preview: "🍚🥘🍢",
  },
  {
    Icon: ShoppingCart,
    title: "Place your order",
    desc: "Add dishes to your cart, choose a pickup or delivery time, and check out securely. Orders are confirmed in minutes.",
    preview: "🛒✅📦",
  },
  {
    Icon: Home,
    title: "Enjoy at home",
    desc: "Your cook prepares your order fresh and delivers it warm to your door. No restaurant markups — just community love.",
    preview: "🏠❤️🍽️",
  },
];

export function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="bg-forest px-5 py-20 text-center md:px-20">
        <div className="mx-auto max-w-[760px]">
          <h1 className="mb-4 text-4xl font-medium text-gold md:text-5xl">
            How Fricaa Foods works
          </h1>
          <p className="text-base font-body text-white/80">
            From craving to doorstep in 3 simple steps
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="px-5 py-20 md:px-20">
        <div className="mx-auto flex max-w-[720px] flex-col gap-8">
          {STEPS.map((step, i) => (
            <Fragment key={step.title}>
              <HowStepCard step={step} index={i} />
              {i < STEPS.length - 1 && (
                <div className="flex justify-center" aria-hidden="true">
                  <ArrowRight size={22} className="rotate-90 text-forest/40" />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="px-5 pb-20 md:px-20">
        <div className="mx-auto max-w-[720px] rounded-2xl bg-forest px-8 py-10 text-center">
          <h2 className="mb-2 text-2xl font-medium text-gold">Ready to order?</h2>
          <p className="mb-6 text-sm font-body text-white/75">
            Discover authentic African meals from community cooks near you.
          </p>
          <Link to="/menu" className="btn btn-secondary px-7">
            Browse the menu
          </Link>
        </div>
      </section>
    </main>
  );
}
