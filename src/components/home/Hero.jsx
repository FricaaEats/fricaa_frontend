import { Link } from "react-router";

const HERO_IMAGES = [
  { src: "/images/hero/hero-jollof.jpg", alt: "Jollof rice" },
  { src: "/images/hero/hero-eba.jpg", alt: "Eba" },
  { src: "/images/hero/hero-soup.jpg", alt: "Traditional soup" },
  { src: "/images/hero/hero-smallchops.jpg", alt: "Small chops" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest px-5 py-24 md:py-32 md:px-20">
      {/* Ambient glow accents, forest/gold only */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-forest-light/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1280px]">
        <div className="grid grid-cols-1 gap-14 md:gap-10 md:grid-cols-2 md:items-center">
          {/* Editorial copy */}
          <div className="flex flex-col gap-7">
            <span className="w-fit rounded-full border border-gold/40 bg-gold/15 px-4 py-1.5 text-xs font-body font-medium uppercase tracking-wider text-gold">
              Made with love, just like back home
            </span>

            <h1 className="text-5xl md:text-7xl leading-[1.05] font-medium text-gold font-heading">
              Taste of
              <br />
              <span className="text-white">home,</span> delivered.
            </h1>

            <p className="text-lg leading-relaxed font-body text-white/85 max-w-lg">
              Authentic African meals cooked by community home chefs in
              Nanaimo, BC — delivered straight to your door.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/menu"
                className="btn btn-secondary px-8 py-3.5 text-base"
              >
                Order now
              </Link>
              <Link
                to="/become-a-cook"
                className="btn btn-ghost-gold px-8 py-3.5 text-base"
              >
                Become a cook
              </Link>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="font-heading text-2xl text-gold">100+</p>
                <p className="font-body text-sm text-white/70">
                  Orders delivered
                </p>
              </div>
              <div className="h-8 w-px bg-white/20" />
              <div>
                <p className="font-heading text-2xl text-gold">5★</p>
                <p className="font-body text-sm text-white/70">
                  Rated by locals
                </p>
              </div>
            </div>
          </div>

          {/* Cinematic image collage */}
          <div className="relative w-full">
            <div
              className="overflow-hidden rounded-2xl shadow-2xl ring-2 ring-gold/30"
              style={{ minHeight: "420px" }}
            >
              <img
                src={HERO_IMAGES[0].src}
                alt={HERO_IMAGES[0].alt}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating dish-of-the-week style card */}
            <div className="absolute -bottom-8 -left-6 w-48 rounded-xl border-2 border-gold bg-cream p-3 shadow-xl md:w-56">
              <div className="mb-2 overflow-hidden rounded-lg">
                <img
                  src={HERO_IMAGES[1].src}
                  alt={HERO_IMAGES[1].alt}
                  className="h-24 w-full object-cover"
                />
              </div>
              <p className="font-heading text-sm text-midnight">
                {HERO_IMAGES[1].alt}
              </p>
              <p className="font-body text-xs font-medium text-forest">
                Fan favorite
              </p>
            </div>

            {/* Floating small accent thumbnails */}
            <div className="absolute -top-6 -right-4 hidden gap-3 md:flex">
              {[HERO_IMAGES[2], HERO_IMAGES[3]].map((img) => (
                <div
                  key={img.src}
                  className="h-20 w-20 overflow-hidden rounded-xl border-2 border-gold shadow-lg"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}