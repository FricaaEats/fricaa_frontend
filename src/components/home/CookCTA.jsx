import { Link } from "react-router";

export function CookCTA() {
  return (
    <section className="bg-forest px-5 py-24 md:py-32 md:px-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-12">
          <div className="flex-1">
            <h2 className="text-5xl md:text-6xl font-medium text-gold font-heading mb-6">
              Are you a cook?
            </h2>
            <p className="text-xl text-white/85 font-body mb-10 max-w-xl leading-relaxed">
              Turn your kitchen into income. Join our community of home chefs and reach customers who crave authentic African cuisine.
            </p>
            <Link to="/become-a-cook" className="btn btn-secondary px-8 py-3.5 text-base">
              Join as a cook
            </Link>
          </div>
          <div className="hidden md:flex items-center justify-end">
            <div className="text-right">
              <div className="text-7xl md:text-8xl font-medium font-heading text-white/10 leading-none mb-4">
                Earn
              </div>
              <div className="text-5xl font-medium text-gold font-heading">
                From home
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
