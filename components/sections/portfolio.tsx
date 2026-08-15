"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { projects } from "@/lib/data";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";

const categories = [
  "All Works",
  "Website Landing Page",
  "Dashboard",
  "E-Commerce",
  "Mobile Apps",
  "Social Media Design",
];

const tints = ["tint-blue", "tint-slate", "tint-indigo", "tint-mint"] as const;

function LogoBadge({ title, logo }: { title: string; logo: string | null }) {
  const [error, setError] = React.useState(false);
  if (!logo || error) {
    return (
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm text-sm font-bold text-foreground">
        {title.charAt(0)}
      </span>
    );
  }
  return (
    <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm">
      <Image
        src={logo}
        alt={title}
        width={48}
        height={48}
        className="h-full w-full object-contain p-1"
        unoptimized
        onError={() => setError(true)}
      />
    </span>
  );
}

export function Portfolio() {
  const [active, setActive] = React.useState("All Works");
  const filtered = active === "All Works" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="work" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent-blue">
            Selected Work
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Projects that shipped.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            A mix of dashboards, mobile apps, landing pages, and brand systems built for global clients.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide sm:flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActive(category)}
                className={cn(
                  "whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all",
                  active === category
                    ? "bg-foreground text-background"
                    : "border border-border bg-white text-muted-foreground hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <motion.div layout className="mt-12 space-y-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const tint = tints[index % tints.length];
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={cn("section-card", tint)}
                >
                  <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                    <div className="flex flex-col items-start order-2 lg:order-1">
                      <LogoBadge title={project.title} logo={project.logo} />

                      <span className="mt-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                        {project.category}
                      </span>
                      <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>

                      <div className="mt-8 flex flex-wrap gap-3">
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-accent-blue hover:text-accent-blue-foreground sm:w-auto"
                        >
                          View case study
                          <ArrowRight className="size-4" />
                        </Link>

                        {project.links
                          .filter((link) => !link.label.toLowerCase().includes("figma"))
                          .slice(0, 2)
                          .map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-foreground px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent-blue hover:bg-accent-blue/10 hover:text-accent-blue sm:w-auto"
                            >
                              <ExternalLink className="size-4" />
                              {link.label}
                            </a>
                          ))}
                      </div>
                    </div>

                    <Link
                      href={`/work/${project.slug}`}
                      className="group relative order-1 lg:order-2 block overflow-hidden rounded-2xl bg-white shadow-xl transition-transform hover:scale-[1.02]"
                    >
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        width={1200}
                        height={800}
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
