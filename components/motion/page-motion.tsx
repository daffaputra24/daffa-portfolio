"use client";

import * as React from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const EASE = "expo.out";

function whenLoaderDone(): Promise<void> {
  if (window.__loaderDone || !document.querySelector("[data-loader]")) return Promise.resolve();
  return new Promise((resolve) => {
    window.addEventListener("loader:done", () => resolve(), { once: true });
    // never block the page on the loader
    setTimeout(resolve, 3500);
  });
}

/**
 * Wires up every scroll and entrance animation on the current page, driven by data attributes:
 *
 * - data-split="lines" | "words"   text rises line by line (or word by word) out of a mask
 * - data-split-hero                 same, but plays right after the intro loader instead of on scroll
 * - data-reveal                     fades up as it enters the viewport (data-reveal-delay for stagger)
 * - data-reveal-group               children with data-reveal inside it stagger together
 * - data-highlight                  words light up one by one as you scroll through (scrubbed)
 * - data-parallax                   the image inside drifts slower than the page
 * - data-count="80"                 counts up from 0 when it enters the viewport
 * - data-wordmark                   giant name: letters slide up in sequence
 * - data-theme="dark"               sections that switch the fixed nav to light-on-dark
 */
export function PageMotion() {
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.__motionReady = true;
      document.documentElement.classList.remove("js-motion");
      return;
    }

    let ctx: gsap.Context | undefined;
    const splits: SplitText[] = [];
    let cancelled = false;

    (async () => {
      await document.fonts?.ready;
      if (cancelled) return;

      ctx = gsap.context(() => {
        // ---------- split text: scroll-triggered ----------
        gsap.utils.toArray<HTMLElement>("[data-split]:not([data-split-hero])").forEach((el) => {
          const type = el.dataset.split === "words" ? "words" : "lines";
          const split = SplitText.create(el, { type: `${type},lines`, mask: "lines", linesClass: "split-line" });
          splits.push(split);
          gsap.set(el, { autoAlpha: 1 });
          gsap.from(type === "words" ? split.words : split.lines, {
            yPercent: 110,
            duration: 1.2,
            ease: EASE,
            stagger: type === "words" ? 0.035 : 0.09,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        // ---------- split text: hero (after loader) ----------
        const heroEls = gsap.utils.toArray<HTMLElement>("[data-split-hero]");
        const heroTl = gsap.timeline({ paused: true });
        heroEls.forEach((el, i) => {
          const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line" });
          splits.push(split);
          gsap.set(el, { autoAlpha: 1 });
          heroTl.from(split.lines, { yPercent: 110, duration: 1.3, ease: EASE, stagger: 0.1 }, i * 0.15);
        });
        const heroFade = gsap.utils.toArray<HTMLElement>("[data-hero-fade]");
        if (heroFade.length) {
          gsap.set(heroFade, { autoAlpha: 0, y: 24 });
          heroTl.to(heroFade, { autoAlpha: 1, y: 0, duration: 1, ease: EASE, stagger: 0.08 }, 0.35);
        }

        // ---------- giant wordmark ----------
        gsap.utils.toArray<HTMLElement>("[data-wordmark]").forEach((el) => {
          // Split into words too, so a word never breaks across lines, and mask by line
          // (with extra room) so descenders like "y" and "p" and tight letter pairs are never clipped.
          const split = SplitText.create(el, {
            type: "lines,words,chars",
            mask: "lines",
            linesClass: "split-line wordmark-line",
          });
          splits.push(split);
          gsap.set(el, { autoAlpha: 1 });
          const anim = { yPercent: 105, duration: 1.4, ease: EASE, stagger: 0.04 };
          if (el.hasAttribute("data-split-hero") || el.closest("[data-hero]")) {
            heroTl.from(split.chars, anim, 0.25);
          } else {
            gsap.from(split.chars, { ...anim, scrollTrigger: { trigger: el, start: "top 95%", once: true } });
          }
        });

        whenLoaderDone().then(() => heroTl.play());

        // ---------- fade-up reveals ----------
        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>("[data-reveal]");
          gsap.set(items, { autoAlpha: 0, y: 40 });
          ScrollTrigger.batch(items, {
            start: "top 90%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.1, ease: EASE, stagger: 0.08, overwrite: true }),
          });
        });
        gsap.utils
          .toArray<HTMLElement>("[data-reveal]")
          .filter((el) => !el.closest("[data-reveal-group]"))
          .forEach((el) => {
            const delay = Number(el.dataset.revealDelay ?? 0);
            gsap.fromTo(
              el,
              { autoAlpha: 0, y: 40 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 1.1,
                delay,
                ease: EASE,
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
              }
            );
          });

        // ---------- scrubbed word highlight ----------
        gsap.utils.toArray<HTMLElement>("[data-highlight]").forEach((el) => {
          const split = SplitText.create(el, { type: "words" });
          splits.push(split);
          gsap.set(el, { autoAlpha: 1 });
          gsap.fromTo(
            split.words,
            { opacity: 0.18 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
            }
          );
        });

        // ---------- parallax images ----------
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((wrap) => {
          const inner = wrap.querySelector<HTMLElement>("[data-parallax-inner]") ?? wrap.firstElementChild;
          if (!inner) return;
          gsap.fromTo(
            inner,
            { yPercent: -7, scale: 1.14 },
            {
              yPercent: 7,
              scale: 1.14,
              ease: "none",
              scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });

        // ---------- count-up numbers ----------
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const obj = { v: 0 };
          el.textContent = "0";
          gsap.to(obj, {
            v: end,
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(obj.v));
            },
          });
        });

        // ---------- nav theme over dark sections ----------
        const nav = document.querySelector<HTMLElement>("[data-nav]");
        if (nav) {
          gsap.utils.toArray<HTMLElement>('[data-theme="dark"]').forEach((section) => {
            ScrollTrigger.create({
              trigger: section,
              start: "top 40px",
              end: "bottom 40px",
              onToggle: (self) => nav.classList.toggle("nav-on-dark", self.isActive),
            });
          });
        }
      });

      window.__motionReady = true;
      ScrollTrigger.refresh();
    })();

    // Layout shifts (images loading, accordions) move trigger points: keep them fresh.
    let t: ReturnType<typeof setTimeout> | undefined;
    const ro = new ResizeObserver(() => {
      clearTimeout(t);
      t = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    ro.observe(document.body);

    return () => {
      cancelled = true;
      clearTimeout(t);
      ro.disconnect();
      ctx?.revert();
      splits.forEach((s) => s.revert());
      document.querySelector("[data-nav]")?.classList.remove("nav-on-dark");
    };
  }, []);

  return null;
}
