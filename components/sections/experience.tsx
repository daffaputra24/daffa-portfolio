"use client";

import * as React from "react";
import { experienceModes, experienceOrder, experiences } from "@/lib/data";

const ordered = experienceOrder
  .map((id) => experiences.find((e) => e.id === id))
  .filter((e): e is (typeof experiences)[number] => Boolean(e));

export function Experience() {
  const [open, setOpen] = React.useState<string | null>(ordered[0]?.id ?? null);

  return (
    <section id="experience" className="wrap pb-[110px] pt-[130px]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <h2 data-split className="font-display text-[clamp(36px,4vw,56px)] font-semibold tracking-[-0.03em] text-ink">
          Experience
        </h2>
        <span className="label-mono text-dim">Fintech · SaaS · Agency · Consumer brands</span>
      </div>

      <div data-reveal-group>
        {ordered.map((job) => {
          const isOpen = open === job.id;
          const panelId = `job-${job.id}`;
          return (
            <div key={job.id} className="rule" data-reveal>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : job.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group flex min-h-11 w-full flex-wrap items-baseline gap-x-8 gap-y-1.5 py-[26px] text-left md:grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_190px_24px] md:gap-x-8"
              >
                <span className="flex-[1_1_340px] font-display text-[26px] font-semibold tracking-[-0.02em] text-ink transition-transform duration-500 group-hover:translate-x-1.5">
                  {job.company}
                </span>
                <span className="flex-[1_1_260px] text-[17px] text-body">{job.role}</span>
                <span className="flex-[0_0_190px] font-mono text-[13px] uppercase text-dim">{job.period}</span>
                <span
                  aria-hidden="true"
                  className="relative ml-auto size-6 shrink-0 self-center md:ml-0"
                >
                  <span className="absolute left-0 top-1/2 h-[1.5px] w-6 -translate-y-1/2 bg-ink" />
                  <span
                    className={`absolute left-1/2 top-0 h-6 w-[1.5px] -translate-x-1/2 bg-ink transition-transform duration-500 ${isOpen ? "scale-y-0" : ""}`}
                  />
                </span>
              </button>
              <div
                id={panelId}
                role="region"
                aria-label={`${job.company} details`}
                className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.65,0,0.2,1)] ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-wrap gap-x-8 gap-y-4 pb-8 md:grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_190px_24px] md:gap-x-8">
                    <span className="flex-[1_1_340px] font-mono text-[13px] uppercase text-dim md:col-start-1">
                      {experienceModes[job.id]}
                    </span>
                    <ul className="flex-[2_1_480px] list-disc pl-[18px] text-[17px] leading-[1.6] text-body md:col-span-3 md:col-start-2 md:-ml-[18px]">
                      {job.highlights.map((h) => (
                        <li key={h} className="mb-1.5">
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <div className="rule" />
      </div>
    </section>
  );
}
