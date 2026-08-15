"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  CheckCircle,
  Clock,
  Database,
  ExternalLink,
  Globe,
  Layout,
  Lightbulb,
  Monitor,
  Palette,
  Shield,
  Smartphone,
  Star,
  TrendingUp,
  Users,
  Zap,
  ZoomIn,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Lightbox } from "@/components/lightbox";

interface LinkItem {
  label: string;
  url: string;
}

interface Project {
  slug: string;
  title: string;
  logo: string | null;
  category: string;
  year: string;
  role: string;
  description: string;
  overview: string;
  process: string[];
  solutions: string[];
  results: string[];
  links: LinkItem[];
  coverImage: string;
  images: string[];
}

interface ProjectDetailProps {
  project: Project;
}

const SOLUTION_ICONS = [Lightbulb, Layout, Palette, Smartphone, Monitor, Database, Shield, Globe, Zap];
const SOLUTION_TINTS = ["tint-blue", "tint-slate", "tint-indigo", "tint-mint", "tint-blue", "tint-slate", "tint-indigo", "tint-mint", "tint-blue"];
const RESULT_ICONS = [TrendingUp, CheckCircle, Award, Users, Clock, Star];

export function ProjectDetail({ project }: ProjectDetailProps) {
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [lightboxIndex, setLightboxIndex] = React.useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <main className="min-h-screen bg-background pb-16">
      <header className="fixed left-0 right-0 top-0 z-50 py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between rounded-full glass-strong px-5 py-2.5">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-accent-blue transition-colors"
            >
              <ArrowLeft className="size-4" />
              Back to work
            </Link>
            <span className="hidden text-sm font-medium text-muted-foreground sm:block">
              {project.title}
            </span>
          </nav>
        </div>
      </header>

      <section className="pt-32 sm:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="section-card tint-blue">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="flex flex-col justify-center">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {project.category}
                </span>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  {project.title}
                </h1>
                <p className="mt-2 text-base font-medium text-accent-blue">
                  {project.role} · {project.year}
                </p>
                <p className="mt-6 text-base sm:text-lg leading-relaxed text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {project.links
                    .filter((link) => !link.label.toLowerCase().includes("figma"))
                    .map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-colors hover:bg-accent-blue hover:text-accent-blue-foreground sm:w-auto"
                      >
                        <ExternalLink className="size-4" />
                        {link.label}
                      </a>
                    ))}
                </div>
              </div>

              <button
                onClick={() => openLightbox(0)}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-xl text-left"
              >
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  width={1200}
                  height={800}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/20">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                    <ZoomIn className="size-5" />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-12 sm:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-16">
            <div className="space-y-14">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Project Description
                </h2>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
                  {project.overview}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Process
                </h2>
                <ul className="mt-5 space-y-4">
                  {project.process.map((step, index) => (
                    <li key={index} className="flex gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-blue text-sm font-semibold text-white">
                        {index + 1}
                      </span>
                      <p className="text-base leading-relaxed text-muted-foreground">{step}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Solution I Provide
                </h2>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {project.solutions.map((solution, index) => {
                    const Icon = SOLUTION_ICONS[index % SOLUTION_ICONS.length];
                    const tint = SOLUTION_TINTS[index % SOLUTION_TINTS.length];
                    return (
                      <li
                        key={index}
                        className={cn(
                          "group relative overflow-hidden rounded-2xl p-5 shadow-sm transition-all hover:shadow-md",
                          tint
                        )}
                      >
                        <div className="flex items-start gap-4">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/80 text-foreground shadow-sm transition-transform group-hover:scale-110">
                            <Icon className="size-5" />
                          </span>
                          <p className="text-base leading-relaxed text-foreground/80">{solution}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Results
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {project.results.map((result, index) => {
                    const Icon = RESULT_ICONS[index % RESULT_ICONS.length];
                    return (
                      <div
                        key={index}
                        className="group relative overflow-hidden rounded-2xl bg-white p-5 shadow-sm transition-all hover:shadow-md"
                      >
                        <div className="absolute right-0 top-0 h-24 w-24 -translate-y-1/2 translate-x-1/2 rounded-full bg-accent-blue/5 transition-transform group-hover:scale-150" />
                        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-accent-blue/10 text-accent-blue">
                          <Icon className="size-5" />
                        </span>
                        <p className="relative mt-4 text-base leading-relaxed text-foreground/80">
                          {result}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                  Project Info
                </h3>
                <dl className="mt-5 space-y-5">
                  <div>
                    <dt className="text-xs font-medium text-muted-foreground">Year</dt>
                    <dd className="mt-1 text-base font-medium text-foreground">{project.year}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-muted-foreground">Role</dt>
                    <dd className="mt-1 text-base font-medium text-foreground">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-muted-foreground">Category</dt>
                    <dd className="mt-1 text-base font-medium text-foreground">{project.category}</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {project.images.length > 1 && (
        <section className="pt-16 sm:pt-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              More shots
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {project.images.map((src, index) => (
                <button
                  key={`${project.slug}-${index}`}
                  onClick={() => openLightbox(index)}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-lg text-left"
                >
                  <Image
                    src={src}
                    alt={`${project.title} preview ${index + 1}`}
                    width={1200}
                    height={800}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/20">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-foreground opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                      <ZoomIn className="size-5" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <Lightbox
        images={project.images}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </main>
  );
}
