"use client";

import { education, achievements } from "@/lib/data";
import { ScrollReveal } from "@/components/scroll-reveal";
import { GraduationCap, Award, BookOpen, Trophy, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import * as React from "react";

const ACHIEVEMENT_ICONS = [Trophy, Award, BookOpen, Award, Trophy, BookOpen, Trophy];

function AchievementList({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-4", className)}>
      <div className="grid gap-4 sm:grid-cols-3">
        {achievements.slice(0, 3).map((achievement, index) => {
          const Icon = ACHIEVEMENT_ICONS[index % ACHIEVEMENT_ICONS.length];
          return (
            <div
              key={achievement}
              className="section-card tint-slate flex items-center gap-4 p-4 sm:p-5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                <Icon className="size-4 text-accent-blue" />
              </div>
              <p className="text-sm leading-relaxed text-foreground sm:text-base">
                {achievement}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {achievements.slice(3, 5).map((achievement, index) => {
          const Icon = ACHIEVEMENT_ICONS[(index + 3) % ACHIEVEMENT_ICONS.length];
          return (
            <div
              key={achievement}
              className="section-card tint-slate flex items-center gap-4 p-4 sm:p-5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                <Icon className="size-4 text-accent-blue" />
              </div>
              <p className="text-sm leading-relaxed text-foreground sm:text-base">
                {achievement}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {achievements.slice(5, 7).map((achievement, index) => {
          const Icon = ACHIEVEMENT_ICONS[(index + 5) % ACHIEVEMENT_ICONS.length];
          return (
            <div
              key={achievement}
              className="section-card tint-slate flex items-center gap-4 p-4 sm:p-5"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                <Icon className="size-4 text-accent-blue" />
              </div>
              <p className="text-sm leading-relaxed text-foreground sm:text-base">
                {achievement}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Education() {
  const [achievementsOpen, setAchievementsOpen] = React.useState(false);

  return (
    <section id="education" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent-blue">
            Education & Achievements
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Always learning, always building.
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <ScrollReveal delay={0.1} className="lg:col-span-2">
            <div className="section-card tint-blue h-full p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-foreground text-background">
                  <GraduationCap className="size-7" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                    {education.degree}
                  </h3>
                  <p className="mt-2 text-lg font-medium text-accent-blue">
                    {education.school}
                  </p>
                  <p className="mt-1 text-base text-muted-foreground">
                    {education.period}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="section-card tint-indigo flex h-full flex-col justify-center p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                GPA
              </span>
              <span className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
                {education.gpa.split(" ")[0]}
              </span>
              <span className="mt-1 text-sm text-muted-foreground">out of 4.00</span>
            </div>
          </ScrollReveal>
        </div>

        {/* Desktop achievements */}
        <div className="hidden sm:block">
          <AchievementList className="mt-8" />
        </div>

        {/* Mobile achievements dropdown */}
        <div className="mt-8 sm:hidden">
          <button
            type="button"
            onClick={() => setAchievementsOpen((v) => !v)}
            className="section-card tint-slate flex w-full items-center justify-between p-4 text-left"
            aria-expanded={achievementsOpen}
          >
            <span className="flex items-center gap-3">
              <Trophy className="size-5 text-accent-blue" />
              <span className="font-semibold text-foreground">Achievements</span>
              <span className="rounded-full bg-accent-blue/10 px-2 py-0.5 text-xs font-medium text-accent-blue">
                {achievements.length}
              </span>
            </span>
            <ChevronDown
              className={cn(
                "size-5 shrink-0 text-muted-foreground transition-transform duration-300",
                achievementsOpen && "rotate-180"
              )}
            />
          </button>

          <div
            className={cn(
              "grid transition-all duration-300 ease-in-out",
              achievementsOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            )}
          >
            <div className="overflow-hidden pt-4">
              <AchievementList />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
