import { Hero } from "../components/home/Hero.jsx";
import { DishOfTheWeek } from "../components/home/DishOfTheWeek.jsx";
import { FeaturedDishes } from "../components/home/FeaturedDishes.jsx";
import { HowItWorksPreview } from "../components/home/HowItWorksPreview.jsx";
import { CookCTA } from "../components/home/CookCTA.jsx";
import { Testimonials } from "../components/home/Testimonials.jsx";

export function HomePage() {
  return (
    <main>
      <Hero />
      <DishOfTheWeek />
      <FeaturedDishes />
      <HowItWorksPreview />
      <CookCTA />
      <Testimonials />
    </main>
  );
}
