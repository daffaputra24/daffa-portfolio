"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
    __motionReady?: boolean;
    __loaderDone?: boolean;
  }
}

const NAV_OFFSET = -76;

/** Scrolls to an element id, through Lenis when it is running. */
export function scrollToHash(hash: string, immediate = false) {
  const id = hash.replace(/^#/, "");
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: NAV_OFFSET, immediate, duration: 1.4 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET;
    window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
  }
}

/**
 * Lenis smooth scrolling, kept in sync with GSAP ScrollTrigger.
 * Off for the Sanity Studio (/admin) and for people who prefer reduced motion.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  React.useEffect(() => {
    if (isAdmin) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page anchor links (e.g. "/#work" while already on "/") scroll smoothly.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || !href.includes("#")) return;
      const url = new URL(href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      if (!document.getElementById(url.hash.slice(1))) return;
      e.preventDefault();
      history.pushState(null, "", url.hash);
      scrollToHash(url.hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, [isAdmin]);

  // On route change: start at the top, or at the hash target if the URL has one.
  React.useEffect(() => {
    if (isAdmin) return;
    const hash = window.location.hash;
    if (hash) {
      const t = setTimeout(() => scrollToHash(hash, true), 60);
      return () => clearTimeout(t);
    }
    window.__lenis?.scrollTo(0, { immediate: true });
  }, [pathname, isAdmin]);

  return null;
}
