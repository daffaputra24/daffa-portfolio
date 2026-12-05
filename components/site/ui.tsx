import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Text that rolls up to a copy of itself on hover (needs a .roll-host ancestor). */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

export function ArrowUpRight({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={cn("arrow", className)}>
      <path d="M4 12L12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ArrowDown({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={cn("arrow arrow-down", className)}>
      <path d="M8 3v10M3.5 8.5L8 13l4.5-4.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function ArrowRight({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={cn("arrow", className)}>
      <path d="M3 8h10M8.5 3.5L13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

type BtnProps = {
  href: string;
  children: string;
  variant?: "dark" | "outline" | "light" | "outline-light";
  icon?: "up-right" | "down" | "none";
  external?: boolean;
  className?: string;
};

const variants = {
  dark: "bg-ink text-cream hover:bg-[#333]",
  outline: "border border-ink text-ink hover:bg-ink hover:text-cream",
  light: "bg-cream text-ink hover:bg-white",
  "outline-light": "border border-cream text-cream hover:bg-cream hover:text-ink",
};

/** Square-cornered button with rolling label and nudging arrow, as in the reference site. */
export function Btn({ href, children, variant = "dark", icon = "up-right", external, className }: BtnProps) {
  const isExternal = external ?? /^(https?:|mailto:)/.test(href);
  const cls = cn(
    "roll-host arrow-host inline-flex min-h-12 items-center gap-2.5 px-[22px] py-3.5 font-display text-[17px] font-medium transition-colors duration-300",
    variants[variant],
    className
  );
  const inner = (
    <>
      <Roll>{children}</Roll>
      {icon === "up-right" && <ArrowUpRight />}
      {icon === "down" && <ArrowDown />}
    </>
  );
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="bg-chip px-3 py-1.5 font-display text-[15px] font-medium text-chip-ink">{children}</span>
  );
}

export function MonoLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("label-mono text-dim", className)}>{children}</span>;
}
