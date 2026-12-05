import { personal } from "@/lib/data";
import { ArrowDown, ArrowUpRight } from "@/components/site/ui";

const cards = [
  { label: "WhatsApp", value: personal.phoneDisplay, href: personal.whatsapp },
  { label: "LinkedIn", value: "/in/mdaffaputrawibowo", href: personal.linkedin },
  { label: "Full portfolio", value: "Case studies (PDF)", href: personal.portfolio },
  { label: "Resume", value: "Download CV", href: personal.portfolio, down: true },
];

export function Contact() {
  return (
    <section id="contact" data-theme="dark" className="dots bg-ink py-24 text-cream">
      <div className="wrap">
        <div className="flex flex-wrap items-stretch gap-x-16 gap-y-12">
          <div className="flex min-w-0 flex-[1_1_460px] flex-col justify-between gap-10">
            <div>
              <div className="inline-flex items-center gap-2.5 border border-cream/25 px-3.5 py-2 font-mono text-xs uppercase" data-reveal>
                <span className="size-2 rounded-full bg-[#5BC27A]" aria-hidden="true" />
                Available for new work
              </div>
              <h2
                data-split
                className="mt-7 font-display text-[clamp(44px,5.4vw,78px)] font-semibold leading-[0.98] tracking-[-0.04em]"
              >
                Let&apos;s build something <span className="text-faint-dark">meaningful.</span>
              </h2>
              <p data-reveal className="mt-6 max-w-[540px] text-lg leading-[1.55] text-dim-dark">
                Have a project or a role in mind? If you need a designer who understands conversion, systems and business
                context, let&apos;s talk.
              </p>
            </div>
            <dl className="grid grid-cols-3" data-reveal>
              {[
                ["Open for", "Full-time · Contract · Freelance"],
                ["Timezone", "GMT+7 (WIB)"],
                ["Work mode", "Remote · Relocation"],
              ].map(([k, v]) => (
                <div key={k} className="rule-dark pr-3 pt-3.5">
                  <dt className="font-mono text-[11px] uppercase text-[#A8A19A]">{k}</dt>
                  <dd className="mt-2 text-[15px] leading-[1.4]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div data-reveal-group className="grid min-w-0 flex-[1_1_480px] grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              data-reveal
              href={`mailto:${personal.email}`}
              className="arrow-host group flex min-h-[190px] flex-col justify-between gap-6 bg-cream p-7 text-ink transition-colors duration-500 hover:bg-white sm:col-span-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase text-dim">Email · fastest reply</span>
                <ArrowUpRight size={28} />
              </div>
              <span className="break-all font-display text-[clamp(20px,2.3vw,32px)] font-semibold tracking-[-0.02em]">
                {personal.email}
              </span>
            </a>
            {cards.map((c) => (
              <a
                key={c.label}
                data-reveal
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow-host flex min-h-[150px] flex-col justify-between gap-5 border border-cream/20 bg-cream/[0.04] p-[22px] transition-colors duration-500 hover:border-cream/60 hover:bg-cream/[0.08]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase text-[#A8A19A]">{c.label}</span>
                  {c.down ? <ArrowDown size={22} /> : <ArrowUpRight size={22} />}
                </div>
                <span className="font-display text-[22px] font-semibold tracking-[-0.01em]">{c.value}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
