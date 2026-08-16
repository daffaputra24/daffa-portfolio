"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Briefcase, Mail, Download } from "lucide-react";
import { personal, profile, capabilities } from "@/lib/data";
import { ScrollReveal } from "@/components/scroll-reveal";

export function About() {
  return (
    <section id="about" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="flex min-w-0 flex-col items-start">
              <span className="text-sm font-semibold uppercase tracking-widest text-accent-blue">
                About Me
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Hi, I&apos;m Daffa! <span className="text-3xl">👋</span>
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-muted-foreground">
                {profile.headline}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {profile.body}
              </p>

              <div className="mt-8 w-full overflow-hidden sm:overflow-visible">
                {/* Mobile: horizontal marquee */}
                <div className="animate-marquee flex w-max gap-2 hover:[animation-play-state:paused] sm:hidden">
                  {[...capabilities, ...capabilities].map((cap, i) => (
                    <span
                      key={`mobile-${cap}-${i}`}
                      className="whitespace-nowrap rounded-full bg-accent-blue/10 px-4 py-2 text-sm font-medium text-accent-blue"
                    >
                      {cap}
                    </span>
                  ))}
                </div>

                {/* Desktop: wrap as before */}
                <div className="hidden flex-wrap gap-2 sm:flex">
                  {capabilities.map((cap) => (
                    <span
                      key={`desktop-${cap}`}
                      className="rounded-full bg-accent-blue/10 px-4 py-2 text-sm font-medium text-accent-blue"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link href={`mailto:${personal.email}`} className="btn-pill">
                  <Mail className="size-4" />
                  Send me a message
                </Link>
                <a
                  href="https://drive.google.com/file/d/1pbLcaavjUZWT0acigtcHYZ3MNo9E5o71/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-outline"
                >
                  <Download className="size-4" />
                  Download CV
                </a>
              </div>
            </div>

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] bg-muted shadow-xl lg:aspect-auto lg:min-h-[480px]">
              <Image
                src={personal.photo}
                alt={personal.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="section-card tint-blue flex items-center gap-3 p-4 sm:p-5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                <MapPin className="size-4 text-accent-blue" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Based in
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {personal.location}
                </p>
              </div>
            </div>

            <div className="section-card tint-mint flex items-center gap-3 p-4 sm:p-5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                <Briefcase className="size-4 text-accent-blue" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Availability
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {personal.availability}
                </p>
              </div>
            </div>

            <a
              href={`mailto:${personal.email}`}
              className="section-card tint-slate flex items-center gap-3 p-4 sm:p-5 transition-colors hover:bg-accent-blue/5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                <Mail className="size-4 text-accent-blue" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Email
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-foreground">
                  {personal.email}
                </p>
              </div>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
