"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { caseStudyExtras, featuredWork, projects } from "@/lib/data";
import { Lightbox } from "@/components/lightbox";
import { ArrowRight, ArrowUpRight } from "@/components/site/ui";

type Project = (typeof projects)[number];

/** Same order and numbering as the homepage: featured first, then the rest. */
const featured = featuredWork.map((f) => f.slug);
const ordered = [
  ...featured.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean),
  ...projects.filter((p) => !featured.includes(p.slug)),
];

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Keeps the big title on one line: as large as 176px / 12vw, but shrinks for long names
 * so the whole title fits the content width (about 0.6em per character in this face).
 */
function titleSize(title: string) {
  const n = Math.max(title.length, 4);
  return `min(176px, 12vw, calc((min(100vw, 1360px) - 80px) / ${(n * 0.6).toFixed(2)}))`;
}

function splitRole(role: string) {
  const [title, team] = role.split(" — ");
  return { title: title?.trim() ?? role, team: team?.trim() };
}

export function ProjectDetail({ project }: { project: Project }) {
  const [lightbox, setLightbox] = React.useState<number | null>(null);

  const extra = caseStudyExtras[project.slug] ?? {};
  const index = ordered.findIndex((p) => p.slug === project.slug);
  const next = ordered[(index + 1) % ordered.length];
  const { title: roleTitle, team } = splitRole(project.role);
  const liveLink = project.links.find((l) => l.label !== "Figma");
  const host = liveLink ? liveLink.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0] : null;
  const decisionImages = project.images.slice(1);

  return (
    <>
      {/* TITLE */}
      <section id="top" data-hero className="wrap pt-[132px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#work"
            className="roll-host group inline-flex min-h-11 items-center gap-2 font-display text-[17px] font-medium text-ink"
          >
            <span className="transition-transform duration-500 group-hover:-translate-x-1">
              <ArrowRight className="rotate-180" />
            </span>
            Back to work
          </Link>
          <span className="label-mono text-dim">
            Case study {pad(index + 1)} / {pad(ordered.length)}
          </span>
        </div>

        <div data-hero-fade className="mt-[72px] label-mono text-dim">
          {project.category}
          {team ? ` · ${team}` : ""}
        </div>
        <h1
          data-wordmark
          className="mt-2.5 whitespace-nowrap font-display font-extrabold leading-[0.92] tracking-[-0.035em] text-ink"
          style={{ fontSize: titleSize(project.title) }}
        >
          {project.title}
        </h1>
        <p
          data-split-hero
          className="mt-9 max-w-[940px] font-display text-[clamp(26px,2.8vw,40px)] font-medium leading-[1.18] tracking-[-0.02em] text-ink"
        >
          {extra.headline ?? project.description}
        </p>

        <dl data-hero-fade className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-6">
          <div className="rule pt-3.5">
            <dt className="label-mono text-xs text-dim">Role</dt>
            <dd className="mt-2 text-[17px] text-ink">{roleTitle}</dd>
          </div>
          {team && (
            <div className="rule pt-3.5">
              <dt className="label-mono text-xs text-dim">Team</dt>
              <dd className="mt-2 text-[17px] text-ink">{team}</dd>
            </div>
          )}
          <div className="rule pt-3.5">
            <dt className="label-mono text-xs text-dim">Timeline</dt>
            <dd className="mt-2 text-[17px] text-ink">{project.year.replace("–", " – ")}</dd>
          </div>
          <div className="rule pt-3.5">
            <dt className="label-mono text-xs text-dim">Scope</dt>
            <dd className="mt-2 text-[17px] text-ink">{extra.scope ?? project.category}</dd>
          </div>
          {liveLink && (
            <div className="rule pt-3.5">
              <dt className="label-mono text-xs text-dim">{liveLink.label === "Live Site" ? "Live" : liveLink.label}</dt>
              <dd className="mt-2">
                <a
                  href={liveLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arrow-host u-link inline-flex items-center gap-1.5 text-[17px] text-ink"
                >
                  {host} <ArrowUpRight size={14} />
                </a>
              </dd>
            </div>
          )}
        </dl>
      </section>

      {/* HERO IMAGE */}
      <section className="wrap pt-14">
        <button
          type="button"
          onClick={() => setLightbox(0)}
          data-cursor="Expand"
          data-parallax
          className="relative block aspect-[16/9] w-full overflow-hidden bg-sand-deep"
          aria-label={`Open ${project.title} images`}
        >
          <div data-parallax-inner className="absolute inset-0">
            <Image
              src={project.coverImage}
              alt={`${project.title} screens`}
              fill
              sizes="(min-width: 1360px) 1280px, 100vw"
              className="object-cover object-top"
              preload
            />
          </div>
        </button>
      </section>

      {/* CHALLENGE */}
      <section className="wrap pb-24 pt-28">
        <div className="flex flex-wrap gap-x-16 gap-y-8">
          <div className="flex-[1_1_280px]">
            <span className="label-mono text-dim">01 — The challenge</span>
          </div>
          <div className="min-w-0 flex-[3_1_640px]">
            <p
              data-split
              className="font-display text-[clamp(24px,2.4vw,34px)] font-medium leading-[1.25] tracking-[-0.015em] text-ink"
            >
              {extra.challengeLead ?? project.overview}
            </p>
            {extra.challengeLead && (
              <p data-reveal className="mt-7 max-w-[720px] text-lg leading-[1.6] text-body">
                {project.overview}
              </p>
            )}
            {extra.goals && (
              <div data-reveal-group className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-6">
                {extra.goals.map((g, i) => (
                  <div key={g} data-reveal className="rule pt-3.5">
                    <div className="label-mono text-xs text-dim">Goal {i + 1}</div>
                    <div className="mt-2 text-[17px] leading-[1.45] text-ink">{g}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section data-theme="dark" className="dots bg-ink py-24 text-cream">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 data-split className="font-display text-[clamp(32px,3.6vw,52px)] font-semibold tracking-[-0.03em]">
              The outcome
            </h2>
            <span className="label-mono text-dim-dark">02 — Results</span>
          </div>
          <div data-reveal-group className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-x-8">
            {extra.metrics
              ? extra.metrics.map((m) => (
                  <div key={m.label} data-reveal className="rule-dark pt-6">
                    <div className="font-display text-[64px] font-bold leading-none tracking-[-0.04em]">{m.value}</div>
                    <p className="mt-3.5 text-base leading-normal text-dim-dark">{m.label}</p>
                  </div>
                ))
              : project.results.map((r, i) => (
                  <div key={r} data-reveal className="rule-dark pt-6">
                    <div className="font-mono text-sm text-faint-dark">{pad(i + 1)}</div>
                    <p className="mt-4 font-display text-2xl font-medium leading-[1.3] tracking-[-0.01em]">{r}</p>
                  </div>
                ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="wrap pb-10 pt-28">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 data-split className="font-display text-[clamp(32px,3.6vw,52px)] font-semibold tracking-[-0.03em] text-ink">
            How I got there
          </h2>
          <span className="label-mono text-dim">03 — Process</span>
        </div>
        <ol data-reveal-group className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
          {project.process.map((step, i) => {
            const last = i === project.process.length - 1;
            return (
              <li
                key={step}
                data-reveal
                className={`flex min-h-[210px] flex-col justify-between gap-5 p-6 transition-transform duration-500 hover:-translate-y-1 ${
                  last ? "bg-ink text-cream" : "bg-sand text-ink"
                }`}
              >
                <span className={`font-mono text-[13px] ${last ? "text-dim-dark" : "text-dim"}`}>{pad(i + 1)}</span>
                <p className={`text-[15px] leading-normal ${last ? "text-dim-dark" : "text-body"}`}>{step}</p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* DECISIONS */}
      <section className="wrap pb-10 pt-[72px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-6">
          <h2 data-split className="font-display text-[clamp(32px,3.6vw,52px)] font-semibold tracking-[-0.03em] text-ink">
            Key design decisions
          </h2>
          <span className="label-mono text-dim">04 — Solution</span>
        </div>

        {project.solutions.slice(0, decisionImages.length).map((sol, i) => {
          const img = decisionImages[i];
          const title = extra.decisionTitles?.[i];
          const flip = i % 2 === 1;
          return (
            <article
              key={sol}
              className={`rule flex items-center gap-x-14 gap-y-8 pb-12 pt-10 ${flip ? "flex-wrap-reverse" : "flex-wrap"}`}
            >
              {flip && <DecisionImage src={img} alt={title ?? sol} onOpen={() => setLightbox(i + 1)} />}
              <DecisionText index={i} title={title} text={sol} />
              {!flip && <DecisionImage src={img} alt={title ?? sol} onOpen={() => setLightbox(i + 1)} />}
            </article>
          );
        })}

        {/* Decisions without their own image sit side by side. */}
        {project.solutions.length > decisionImages.length && (
          <div data-reveal-group className="grid grid-cols-1 gap-x-14 md:grid-cols-2">
            {project.solutions.slice(decisionImages.length).map((sol, j) => {
              const i = decisionImages.length + j;
              return (
                <article key={sol} className="rule pb-12 pt-10" data-reveal>
                  <DecisionText index={i} title={extra.decisionTitles?.[i]} text={sol} plain />
                </article>
              );
            })}
          </div>
        )}
        <div className="rule" />
      </section>

      {/* GALLERY */}
      {project.images.length > 1 && (
        <section className="wrap pt-14">
          <div className="mb-6 flex items-end justify-between gap-6">
            <h2 className="font-display text-[32px] font-semibold tracking-[-0.02em] text-ink" data-split>
              More shots
            </h2>
            <span className="label-mono text-dim">{project.images.length} images</span>
          </div>
          <div data-reveal-group className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.images.map((src, i) => (
              <button
                key={src}
                type="button"
                data-reveal
                data-cursor="Expand"
                onClick={() => setLightbox(i)}
                className="group relative aspect-[4/3] overflow-hidden bg-sand-deep"
                aria-label={`Open image ${i + 1} of ${project.images.length}`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* NEXT */}
      <section className="wrap pb-24 pt-[72px]">
        <Link
          href={`/work/${next.slug}`}
          data-cursor="Next"
          className="arrow-host group flex flex-wrap items-center gap-x-12 gap-y-8 bg-sand p-8 text-ink transition-colors duration-500 hover:bg-sand-deep"
        >
          <div className="min-w-0 flex-[1_1_320px]">
            <span className="label-mono text-dim">Next project · {pad(((index + 1) % ordered.length) + 1)}</span>
            <div className="mt-3.5 flex items-center gap-4 font-display text-[clamp(44px,5.4vw,80px)] font-bold leading-none tracking-[-0.045em]">
              {next.title}
              <ArrowRight size={48} />
            </div>
            <p className="mt-4 text-[17px] leading-normal text-body">{next.description}</p>
          </div>
          <div className="relative aspect-[16/9] w-full min-w-0 flex-[1_1_440px] overflow-hidden">
            <Image
              src={next.coverImage}
              alt=""
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-top transition-transform duration-[1.2s] group-hover:scale-105"
            />
          </div>
        </Link>
      </section>

      <Lightbox
        images={project.images}
        initialIndex={lightbox ?? 0}
        isOpen={lightbox !== null}
        onClose={() => setLightbox(null)}
      />
    </>
  );
}

function DecisionText({ index, title, text, plain }: { index: number; title?: string; text: string; plain?: boolean }) {
  return (
    <div className="min-w-0 flex-[1_1_360px]" {...(plain ? {} : { "data-reveal": "" })}>
      <span className="label-mono text-dim">Decision {pad(index + 1)}</span>
      {title ? (
        <>
          <h3 className="mt-3.5 font-display text-[34px] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">{title}</h3>
          <p className="mt-4 max-w-[560px] text-[17px] leading-[1.6] text-body">{text}</p>
        </>
      ) : (
        <p className="mt-3.5 max-w-[560px] font-display text-[28px] font-medium leading-[1.25] tracking-[-0.02em] text-ink">
          {text}
        </p>
      )}
    </div>
  );
}

function DecisionImage({ src, alt, onOpen }: { src: string; alt: string; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      data-cursor="Expand"
      data-parallax
      className="relative aspect-[4/3] w-full min-w-0 flex-[1.4_1_520px] overflow-hidden bg-sand-deep"
      aria-label={`Open image: ${alt}`}
    >
      <div data-parallax-inner className="absolute inset-0">
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-top" />
      </div>
    </button>
  );
}

