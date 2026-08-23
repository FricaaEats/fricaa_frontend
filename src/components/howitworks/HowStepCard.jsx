import { useInView } from "../../hooks/useInView.js";

export function HowStepCard({ step, index }) {
  const { Icon, title, desc, preview } = step;
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className="flex flex-col items-start gap-6 rounded-2xl bg-white p-8 shadow-sm md:flex-row"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.5s ease ${index * 0.15}s, transform 0.5s ease ${index * 0.15}s`,
      }}
    >
      <div className="shrink-0">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest/10">
          <Icon size={40} className="text-forest" />
        </div>
      </div>
      <div className="flex-1">
        <span className="mb-3 inline-block rounded-full bg-forest px-3 py-0.5 text-xs font-medium font-heading text-white">
          Step {index + 1}
        </span>
        <h2 className="mb-2 text-xl font-medium text-midnight">{title}</h2>
        <p className="mb-4 text-sm leading-relaxed font-body text-midnight/65">
          {desc}
        </p>
        <div className="rounded-xl bg-cream p-4 text-center text-2xl">
          {preview}
        </div>
      </div>
    </div>
  );
}
