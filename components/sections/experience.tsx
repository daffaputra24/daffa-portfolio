"use client";

import * as React from "react";
import Image from "next/image";
import { MapPin, Calendar, Building2 } from "lucide-react";
import { experiences } from "@/lib/data";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

const tints = ["tint-blue", "tint-slate", "tint-indigo", "tint-mint"] as const;

function LogoBadge({
  title,
  logo,
}: {
  title: string;
  logo: string | null;
}) {
  const [error, setError] = React.useState(false);

  return (
    <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm sm:size-16">
      {logo && !error ? (
        <Image
          src={logo}
          alt={title}
          width={64}
          height={64}
          className="h-full w-full object-contain p-2"
          unoptimized
          onError={() => setError(true)}
        />
      ) : (
        <span className="text-lg font-bold text-foreground sm:text-xl">
          {title.charAt(0)}
        </span>
      )}
    </span>
  );
}

export function Experience() {
  return (
    <section id="experience" className="relative py-16 sm:py-20 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent-blue">
            Experience
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Where I&apos;ve made an impact.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            A track record of leading design across fintech, SaaS, agencies,
            and consumer brands.
          </p>
        </ScrollReveal>

        <StaggerContainer
          className="mt-12 grid gap-5"
          staggerDelay={0.08}
        >
          {experiences.map((exp, index) => (
            <StaggerItem key={exp.id}>
              <div
                className={cn(
                  "section-card rounded-[2rem] p-6 transition-all hover:shadow-sm sm:p-8",
                  tints[index % tints.length]
                )}
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                  {/* Identity */}
                  <div className="lg:w-5/12">
                    <div className="flex items-start gap-4">
                      <LogoBadge title={exp.company} logo={exp.logo ?? null} />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-bold leading-tight text-foreground sm:text-xl">
                          {exp.company}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-accent-blue sm:text-base">
                          {exp.role}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
                        <Calendar className="size-3" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
                        <Building2 className="size-3" />
                        {exp.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
                        <MapPin className="size-3" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="lg:w-7/12">
                    <ul className="space-y-2.5">
                      {exp.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent-blue" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
