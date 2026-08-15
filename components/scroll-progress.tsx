"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollProgress() {
  const progressRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;

    const trigger = ScrollTrigger.create({
      start: "top top",
      end: "bottom bottom",
      scrub: 0.3,
      onUpdate: (self) => {
        gsap.set(progress, { scaleX: self.progress });
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <div className="fixed left-0 right-0 top-0 z-[60] h-1 bg-transparent">
      <div
        ref={progressRef}
        className="h-full origin-left bg-accent-blue"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
