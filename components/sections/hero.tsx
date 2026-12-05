import { clients } from "@/lib/data";
import { Btn } from "@/components/site/ui";

export function Hero() {
  return (
    <section id="top" data-hero className="relative overflow-hidden bg-cream pt-[76px]">
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
        src="/assets/video/hero-loop.mp4"
        poster="/assets/video/hero-poster.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <div className="wrap relative pb-8 pt-20 md:pt-[120px]">
        <div data-hero-fade className="mb-10 flex items-center gap-2.5 label-mono text-ink">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#2F8F4E] opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-[#2F8F4E]" />
          </span>
          Open to work · Remote &amp; relocation
        </div>

        <p
          data-split-hero
          className="max-w-[980px] font-display text-[clamp(28px,3.4vw,46px)] font-medium leading-[1.14] tracking-[-0.02em] text-ink"
        >
          Interfaces that convert.
          <br />
          For fintech, SaaS and enterprise teams who need design to move numbers.
        </p>
        <p
          data-split-hero
          className="mt-9 max-w-[980px] font-display text-[clamp(28px,3.4vw,46px)] font-medium leading-[1.14] tracking-[-0.02em] text-ink"
        >
          I design landing pages, dashboards and mobile apps, and take them from Figma to a live build.
        </p>

        <div data-hero-fade className="mt-14 flex flex-wrap gap-3">
          <Btn href="/#work" icon="down">
            See my work
          </Btn>
          <Btn href="https://bit.ly/PortfolioCVDaffa" variant="outline" icon="none">
            Download CV
          </Btn>
        </div>

        <div data-hero-fade className="rule mt-20 flex flex-wrap justify-between gap-4 pt-3.5 label-mono text-dim md:mt-[120px]">
          <span>UI/UX &amp; Product Designer based in Indonesia</span>
          <span>4+ years · SaaS · Fintech · Design systems</span>
        </div>
        <h1
          data-wordmark
          className="mt-1 whitespace-nowrap font-display text-[clamp(72px,17.4vw,252px)] font-extrabold leading-[0.9] tracking-[-0.055em] text-ink"
        >
          daffa putra
        </h1>
      </div>

      <div className="wrap relative pb-24 pt-10">
        <div className="rule flex flex-wrap items-baseline gap-x-10 gap-y-3.5 pt-[18px]" data-reveal>
          <span className="min-w-[120px] label-mono text-dim">Worked with</span>
          <ul className="flex flex-1 flex-wrap gap-x-9 gap-y-2.5 font-display text-[22px] font-semibold text-ink">
            {clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
