import { Star } from "lucide-react";
import { TESTIMONIALS } from "../../data/content.js";

export function Testimonials() {
  return (
    <section className="bg-white px-5 py-24 md:py-32 md:px-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-16">
          <h2 className="mb-4 text-5xl md:text-6xl font-medium text-midnight font-heading">
            What our community says
          </h2>
          <p className="text-xl text-midnight/60 font-body max-w-2xl">
            Real stories from our customers and community members
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl bg-cream p-8 md:p-10 transition-shadow hover:shadow-md"
            >
              <div className="mb-6 flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={18} fill="#e8b400" color="#e8b400" />
                ))}
              </div>
              <blockquote className="mb-6 text-lg leading-relaxed font-body text-midnight/75">
                {`"${t.quote}"`}
              </blockquote>
              <figcaption className="text-base font-medium text-midnight">
                — {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
