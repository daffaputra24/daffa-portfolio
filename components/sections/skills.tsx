"use client";

import { tools } from "@/lib/data";
import { ScrollReveal } from "@/components/scroll-reveal";
import { cn } from "@/lib/utils";
import { PenTool, Palette, Code2, UsersRound } from "lucide-react";

const groups = [
  { key: "design" as const, title: "Design & Prototyping", icon: PenTool },
  { key: "systems" as const, title: "Design Systems", icon: Palette },
  { key: "web" as const, title: "Web & CMS", icon: Code2 },
  { key: "collaboration" as const, title: "Collaboration & Handoff", icon: UsersRound },
] as const;

const tints = ["tint-blue", "tint-slate", "tint-indigo", "tint-mint"] as const;

export function Skills() {
  return (
    <section id="skills" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent-blue">
            Tools & Skills
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            The toolkit behind the work.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            Design craft, system thinking, and delivery workflow—combined to ship at scale.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {groups.map((group, index) => {
            const items = tools[group.key];
            const Icon = group.icon;
            const tint = tints[index % tints.length];
            return (
              <ScrollReveal key={group.key} delay={0.1 + index * 0.05}>
                <div className={cn("section-card h-full p-5 sm:p-6", tint)}>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-foreground text-background">
                      <Icon className="size-4" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">{group.title}</h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-white px-3 py-1.5 text-sm font-medium text-foreground shadow-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
