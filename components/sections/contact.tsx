"use client";

import Link from "next/link";
import { personal } from "@/lib/data";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Mail, Phone, Link2, ArrowUpRight } from "lucide-react";

export function Contact() {
  return (
    <footer id="contact" className="relative bg-foreground py-16 text-background sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s build something meaningful.
          </h2>
          <p className="mt-6 text-base sm:text-lg text-background/70">
            Open for full-time, contract, and freelance UI/UX opportunities. If you need a designer who understands conversion, systems, and business context—let&apos;s talk.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10">
          <Link
            href={`mailto:${personal.email}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-background px-8 py-4 text-base font-semibold text-foreground transition-colors hover:bg-accent-blue hover:text-accent-blue-foreground sm:w-auto"
          >
            <Mail className="size-6 shrink-0 sm:size-5" />
            {personal.email}
          </Link>
        </ScrollReveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          <a
            href="https://wa.me/6282290236383"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition-colors hover:bg-white/10"
          >
            <div className="flex items-center gap-3">
              <Phone className="size-5 text-accent-blue" />
              <span className="text-sm font-medium">WhatsApp</span>
            </div>
            <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
          </a>

          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition-colors hover:bg-white/10"
          >
            <div className="flex items-center gap-3">
              <Link2 className="size-5 text-accent-blue" />
              <span className="text-sm font-medium">LinkedIn</span>
            </div>
            <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
          </a>

          <a
            href={personal.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition-colors hover:bg-white/10"
          >
            <div className="flex items-center gap-3">
              <ArrowUpRight className="size-5 text-accent-blue" />
              <span className="text-sm font-medium">Full Portfolio</span>
            </div>
            <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
          </a>
        </div>

        <div className="mt-20 border-t border-white/10 pt-8 text-center sm:text-left">
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
