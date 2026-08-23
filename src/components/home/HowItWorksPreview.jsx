import { Link } from "react-router";
import { Search, ShoppingCart, Truck } from "lucide-react";

const STEPS = [
  {
    n: "01",
    Icon: Search,
    title: "Browse the menu",
    desc: "Explore authentic dishes from African home cooks right here in Nanaimo.",
  },
  {
    n: "02",
    Icon: ShoppingCart,
    title: "Place your order",
    desc: "Choose your dishes, add to cart, and checkout in under two minutes.",
  },
  {
    n: "03",
    Icon: Truck,
    title: "Receive at your door",
    desc: "Your cook prepares fresh and delivers straight to you, warm and ready.",
  },
];

export function HowItWorksPreview() {
  return (
    <section className="bg-cream px-5 py-24 md:py-32 md:px-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-20">
          <h2 className="text-5xl md:text-6xl font-medium text-midnight font-heading mb-4">
            How it works
          </h2>
          <p className="text-xl text-midnight/60 font-body max-w-2xl">
            Three simple steps to get authentic African meals at your door
          </p>
        </div>

        <div className="grid grid-cols-1 gap-14 md:gap-16 md:grid-cols-3 mb-20">
          {STEPS.map(({ n, Icon, title, desc }) => (
            <div key={n} className="flex flex-col gap-8">
              <span className="text-7xl md:text-8xl font-medium text-forest/10 font-heading leading-none">
                {n}
              </span>
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-forest/10">
                <Icon size={40} className="text-forest" />
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-2xl md:text-3xl font-medium text-midnight font-heading">
                  {title}
                </h3>
                <p className="text-base leading-relaxed font-body text-midnight/65 max-w-sm">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-forest px-8 py-16 md:px-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-4 md:flex-1">
            <h3 className="text-3xl md:text-4xl font-medium text-gold font-heading">
              Ready to taste home?
            </h3>
            <p className="text-lg text-white/85 font-body">
              Browse our full menu and place your order in under two minutes
            </p>
          </div>
          <Link to="/menu" className="btn btn-secondary px-8 py-3.5 whitespace-nowrap text-base">
            Browse the menu
          </Link>
        </div>
      </div>
    </section>
  );
}
