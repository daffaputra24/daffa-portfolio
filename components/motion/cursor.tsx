"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";

/**
 * Over elements with data-cursor="Label" a labelled disc (e.g. "View") follows the
 * pointer. Mouse devices only; off on touch screens and in /admin.
 */
export function Cursor() {
  const pathname = usePathname();
  const ref = React.useRef<HTMLDivElement>(null);
  const labelRef = React.useRef<HTMLSpanElement>(null);
  const isAdmin = Boolean(pathname?.startsWith("/admin"));

  React.useEffect(() => {
    const el = ref.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || isAdmin || !fine || reduce) return;

    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    let active: Element | null = null;
    let placed = false;

    const onMove = (e: PointerEvent) => {
      if (!placed) {
        placed = true;
        gsap.set(el, { x: e.clientX, y: e.clientY });
      }
      xTo(e.clientX);
      yTo(e.clientY);
      const target = (e.target as Element | null)?.closest?.("[data-cursor]") ?? null;
      if (target === active) return;
      active = target;
      if (target && labelRef.current) labelRef.current.textContent = target.getAttribute("data-cursor") ?? "";
      gsap.to(el, { scale: target ? 1 : 0, duration: 0.5, ease: target ? "back.out(1.6)" : "power3.out" });
    };
    const onLeave = () => {
      active = null;
      gsap.to(el, { scale: 0, duration: 0.3 });
    };

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [isAdmin]);

  if (isAdmin) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full bg-ink text-cream"
      style={{ width: 96, height: 96, transform: "translate(-50%, -50%) scale(0)" }}
    >
      <span ref={labelRef} className="font-display text-[15px] font-medium" />
    </div>
  );
}
