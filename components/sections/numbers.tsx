import { stats } from "@/lib/data";

export function Numbers() {
  return (
    <section data-theme="dark" className="dots bg-ink py-[120px] text-cream md:pb-[120px] md:pt-[150px]">
      <div className="wrap">
        <p
          data-highlight
          className="mx-auto max-w-[900px] text-center font-display text-[clamp(32px,4.2vw,58px)] font-semibold leading-[1.1] tracking-[-0.025em]"
        >
          A beautiful page that nobody acts on is just decoration.
        </p>
        <p data-reveal className="mx-auto mt-7 max-w-[620px] text-center text-lg leading-[1.55] text-dim-dark">
          Every layout I make answers one question first:
          <br className="hidden md:block" /> what should the visitor do next, and what is stopping them?
        </p>

        <div data-reveal-group className="mt-20 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:mt-[110px] lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-reveal className="rule-dark pb-2 pr-6 pt-6">
              <div className="whitespace-nowrap font-display text-[clamp(44px,3.9vw,60px)] font-bold leading-none tracking-[-0.04em]">
                {s.prefix}
                <span data-count={s.value}>{s.value}</span>
                {s.suffix}
              </div>
              <p className="mt-3.5 max-w-[260px] text-base leading-normal text-dim-dark">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
