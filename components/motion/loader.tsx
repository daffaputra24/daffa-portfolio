"use client";

import * as React from "react";
import { gsap } from "gsap";

const KEY = "dp-intro-seen";

function finish() {
  window.__loaderDone = true;
  window.dispatchEvent(new Event("loader:done"));
}

/**
 * Intro curtain: the name and a 0→100 counter, then the panel lifts away.
 * Plays once per browser session; skipped for reduced motion.
 */
export function Loader() {
  const ref = React.useRef<HTMLDivElement>(null);
  const countRef = React.useRef<HTMLSpanElement>(null);
  const [show, setShow] = React.useState(true);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    if (reduce || seen || !ref.current) {
      setShow(false);
      finish();
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}

    window.__lenis?.stop();
    const counter = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        window.__lenis?.start();
        setShow(false);
      },
    });
    tl.from("[data-loader-word]", { yPercent: 110, duration: 0.9, ease: "expo.out", stagger: 0.06 })
      .to(
        counter,
        {
          v: 100,
          duration: 1.3,
          ease: "power2.inOut",
          onUpdate: () => {
            if (countRef.current) countRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
          },
        },
        0.1
      )
      .to("[data-loader-bar]", { scaleX: 1, duration: 1.3, ease: "power2.inOut" }, 0.1)
      .add(finish, "+=0.05")
      .to(ref.current, { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "<");

    return () => {
      tl.kill();
      window.__lenis?.start();
    };
  }, []);

  if (!show) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-loader
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-ink px-5 py-6 text-cream md:px-10 md:py-8"
    >
      <div className="flex justify-between label-mono text-dim-dark">
        <span>Portfolio 2026</span>
        <span>
          <span ref={countRef}>000</span>%
        </span>
      </div>
      <div>
        <div className="overflow-hidden">
          <div className="flex gap-[0.25em] font-display font-extrabold leading-[0.9] tracking-[-0.055em] text-[clamp(64px,15vw,220px)]">
            <span data-loader-word>daffa</span>
            <span data-loader-word>putra</span>
          </div>
        </div>
        <div className="mt-6 h-px w-full bg-cream/15">
          <div data-loader-bar className="h-px origin-left scale-x-0 bg-cream" />
        </div>
      </div>
    </div>
  );
}
