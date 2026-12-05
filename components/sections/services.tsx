import { services } from "@/lib/data";

export function Services() {
  return (
    <section id="services" data-theme="dark" className="dots bg-ink pb-[140px] pt-[120px] text-cream">
      <div className="wrap">
        <h2 className="mb-14 font-display text-2xl font-semibold tracking-[-0.01em]" data-reveal>
          What I can help with
        </h2>
        <div className="flex flex-wrap gap-16">
          <ul className="group/svc flex flex-[1_1_520px] flex-col gap-1.5 font-display text-[clamp(34px,4vw,54px)] font-semibold leading-[1.12] tracking-[-0.03em]">
            {services.map((s) => (
              <li key={s} className="overflow-hidden">
                <span
                  data-split="lines"
                  className="block text-cream transition-colors duration-500 group-hover/svc:text-faint-dark hover:!text-cream"
                >
                  {s}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex-[1_1_380px] self-end font-display text-2xl font-medium leading-[1.35]">
            <p data-highlight>
              One designer from research to launch. No meaning lost between the Figma file and the live page.
            </p>
            <p data-highlight className="mt-7">
              From wireframes and design systems to WordPress implementation and AI-assisted handoff with Figma MCP,
              everything works toward a product that ships and performs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
