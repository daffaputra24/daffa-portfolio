"use client";

import * as React from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { navLinks, personal } from "@/lib/data";
import { ArrowUpRight, Roll } from "@/components/site/ui";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  // Transparent over the top of the page; gains its background once you start scrolling.
  React.useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    const raf = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
    };
  }, []);

  // Full-screen menu (mobile): lock scroll and stagger the links in.
  React.useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!reduce && menuRef.current) {
      gsap.fromTo(
        menuRef.current.querySelectorAll("[data-menu-item]"),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.06 },
      );
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        data-nav
        className={cn(
          "group/nav fixed inset-x-0 top-0 z-50 text-ink transition-[background-color,color,backdrop-filter] duration-500 [&.nav-on-dark]:bg-ink/85 [&.nav-on-dark]:text-cream [&.nav-on-dark]:backdrop-blur-md",
          scrolled || open ? "bg-cream/90 backdrop-blur-md" : "bg-transparent",
        )}
      >
        <div className="wrap flex h-[76px] items-center justify-between gap-6">
          <Link
            href="/"
            className="roll-host font-display text-[22px] font-semibold tracking-[-0.02em]"
            aria-label="Daffa Putra, home"
          >
            <Roll>daffa putra</Roll>
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex gap-8 font-display text-lg font-medium">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="roll-host inline-flex min-h-11 items-center"
                  >
                    <Roll>{l.label}</Roll>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${personal.email}`}
              className="roll-host arrow-host hidden min-h-11 items-center gap-2.5 bg-ink px-[18px] py-3 font-display text-[17px] font-medium text-cream transition-colors duration-500 group-[.nav-on-dark]/nav:bg-cream group-[.nav-on-dark]/nav:text-ink sm:inline-flex"
            >
              <Roll>Get in touch</Roll>
              <ArrowUpRight />
            </a>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center font-display text-[17px] font-medium md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Outside <header>: its backdrop-filter would otherwise trap this fixed panel inside the bar. */}
      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="fixed inset-x-0 bottom-0 top-[76px] z-40 flex flex-col justify-between overflow-y-auto bg-ink px-5 pb-8 pt-10 text-cream md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {navLinks.map((l) => (
              <li key={l.href} className="overflow-hidden">
                <Link
                  data-menu-item
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block font-display text-[44px] font-semibold leading-[1.1] tracking-[-0.03em]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-2 text-dim-dark">
            <span className="label-mono">Say hello</span>
            <a
              href={`mailto:${personal.email}`}
              className={cn("break-all font-display text-xl text-cream")}
            >
              {personal.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
