"use client";

import { experiences } from "@/lib/data";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

const tints = ["tint-blue", "tint-slate", "tint-indigo", "tint-mint"] as const;

export function Experience() {
  return (
    <section id="experience" className="relative py-12 sm:py-16 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent-blue">
            Experience
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Where I&apos;ve made an impact.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            A track record of leading design across fintech, SaaS, agencies, and consumer brands.
          </p>
        </ScrollReveal>

        <StaggerContainer className="mt-12 space-y-6" staggerDelay={0.1}>
          {experiences.map((exp, index) => (
            <StaggerItem key={exp.id}>
              <div className={cn("section-card", tints[index % tints.length])}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground sm:text-2xl">{exp.company}</h3>
                    <p className="mt-1 text-base font-medium text-accent-blue">
                      {exp.role} · {exp.category}
                    </p>
                  </div>
                  <span className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-muted-foreground shadow-sm">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{exp.location}</p>
                <ul className="mt-6 space-y-2">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-3 text-base leading-relaxed text-muted-foreground">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-blue" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
