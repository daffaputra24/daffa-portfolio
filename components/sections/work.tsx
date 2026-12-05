import Image from "next/image";
import Link from "next/link";
import { featuredWork, moreWorkDesc, projects } from "@/lib/data";
import { ArrowUpRight, Chip } from "@/components/site/ui";

const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const featuredSlugs = new Set(featuredWork.map((f) => f.slug));
const more = projects.filter((p) => !featuredSlugs.has(p.slug));

const categoryLabel: Record<string, string> = {
  "Website Landing Page": "Landing page",
  "E-Commerce": "E-commerce",
  "Mobile Apps": "Mobile app",
  "Social Media Design": "Social media",
  Dashboard: "Dashboard",
};

export function Work() {
  return (
    <>
      <section id="work" className="wrap pt-[130px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 data-split className="font-display text-[clamp(36px,4vw,56px)] font-semibold tracking-[-0.03em] text-ink">
            Selected work
          </h2>
          <span className="label-mono text-dim">{projects.length} projects · 2020 – 2026</span>
        </div>

        {featuredWork.map((f, i) => {
          const p = bySlug[f.slug];
          if (!p) return null;
          const num = String(i + 1).padStart(2, "0");
          return (
            <article key={f.slug} className="rule flex flex-wrap gap-x-12 gap-y-8 pb-14 pt-10">
              <Link
                href={`/work/${p.slug}`}
                data-cursor="View"
                data-parallax
                className="group relative block aspect-[16/10] min-w-0 flex-[1_1_520px] overflow-hidden bg-sand-deep"
                aria-label={`${p.title} case study`}
              >
                <div data-parallax-inner className="absolute inset-0">
                  <Image
                    src={p.coverImage}
                    alt={`Screens from the ${p.title} project`}
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]"
                    preload={i === 0}
                  />
                </div>
              </Link>
              <div className="flex min-w-0 flex-[1_1_360px] flex-col pt-1" data-reveal>
                <span className="font-mono text-sm text-dim">{num}</span>
                <h3 className="mt-[18px] font-display text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
                  <Link href={`/work/${p.slug}`} className="u-link-in">
                    {p.title}
                  </Link>
                </h3>
                <span className="mt-2.5 font-mono text-[13px] text-dim">{f.meta}</span>
                <p className="mt-5 max-w-[520px] text-lg leading-[1.55] text-body">{f.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {f.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-6 font-display text-[17px] font-medium text-ink">
                  <Link href={`/work/${p.slug}`} className="arrow-host u-link inline-flex min-h-11 items-center gap-2">
                    View case study <ArrowUpRight />
                  </Link>
                  {p.links
                    .filter((l) => l.label !== "Figma")
                    .map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="arrow-host u-link-in inline-flex min-h-11 items-center gap-2 text-dim"
                      >
                        {l.label} <ArrowUpRight />
                      </a>
                    ))}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="wrap pb-[110px] pt-10">
        <h2 data-split className="mb-7 font-display text-[32px] font-semibold tracking-[-0.02em] text-ink">
          More projects
        </h2>
        <ul data-reveal-group>
          {more.map((p, i) => (
            <li key={p.slug} data-reveal>
              <Link
                href={`/work/${p.slug}`}
                className="group arrow-host rule flex flex-wrap items-center gap-x-8 gap-y-3 py-5 text-ink transition-colors duration-300 hover:bg-sand/60"
              >
                <span className="w-8 font-mono text-[13px] text-dim">{String(featuredWork.length + i + 1).padStart(2, "0")}</span>
                <span className="relative h-[75px] w-[120px] shrink-0 overflow-hidden bg-sand-deep">
                  <Image
                    src={p.coverImage}
                    alt=""
                    fill
                    sizes="120px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                </span>
                <span className="flex-[0_0_240px] font-display text-2xl font-semibold tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-1.5">
                  {p.title}
                </span>
                <span className="min-w-0 flex-[1_1_380px] text-base leading-normal text-body">
                  {moreWorkDesc[p.slug] ?? p.description}
                </span>
                <span className="flex flex-[0_0_170px] items-center justify-end gap-2 font-mono text-xs uppercase text-dim">
                  {categoryLabel[p.category] ?? p.category} <ArrowUpRight size={14} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="rule" />
      </section>
    </>
  );
}
