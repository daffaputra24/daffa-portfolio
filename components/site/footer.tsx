import Link from "next/link";
import { personal } from "@/lib/data";

const columns = [
  {
    title: "Navigation",
    links: [
      { label: "Work", href: "/#work" },
      { label: "Services", href: "/#services" },
      { label: "Experience", href: "/#experience" },
      { label: "About", href: "/#about" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "LinkedIn", href: personal.linkedin },
      { label: "WhatsApp", href: personal.whatsapp },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Email me", href: `mailto:${personal.email}` },
      { label: "Back to top ↑", href: "#top" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="wrap pb-6 pt-[90px]">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-10">
        {columns.map((col) => (
          <div key={col.title}>
            <div className="mb-3.5 font-mono text-xs uppercase text-dim">{col.title}</div>
            <ul className="flex flex-col gap-1 font-display text-[26px] font-medium text-ink">
              {col.links.map((l) => {
                const external = l.href.startsWith("http");
                return (
                  <li key={l.label}>
                    {l.href.startsWith("/") ? (
                      <Link href={l.href} className="u-link-in">
                        {l.label}
                      </Link>
                    ) : (
                      <a
                        href={l.href}
                        className="u-link-in"
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {l.label}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="rule mt-20 flex flex-wrap justify-between gap-4 pt-3.5 font-mono text-xs uppercase text-dim">
        <span>© 2026 {personal.name}</span>
        <span>{personal.location}</span>
      </div>
      <div
        data-wordmark
        aria-hidden="true"
        className="mt-2 whitespace-nowrap font-display text-[clamp(48px,16.6vw,244px)] font-extrabold leading-[0.9] tracking-[-0.045em] text-ink"
      >
        daffa putra
      </div>
    </footer>
  );
}
