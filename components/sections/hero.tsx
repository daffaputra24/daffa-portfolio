"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { personal } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative pt-32 pb-12 sm:pt-40 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="section-card tint-blue flex flex-col items-center overflow-hidden text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-sm font-medium text-foreground shadow-sm">
            Hi I&apos;m Daffa <span className="text-base">👋</span>
          </span>

          <h1 className="mt-8 max-w-4xl text-3xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            I design dashboards, apps, and landing pages that convert.
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground">
            UI/UX Designer with 5+ years of experience crafting high-converting
            interfaces for fintech, SaaS, education, and consumer brands.
          </p>

          <div className="mt-10 -mx-8 flex w-[calc(100%+4rem)] flex-wrap items-center justify-center gap-3 px-4 sm:mx-0 sm:w-full sm:px-0">
            <Link href="#work" className="btn-pill">
              My work
            </Link>
            <Link href="#about" className="btn-pill-outline">
              About me
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
