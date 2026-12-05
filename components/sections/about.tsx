import Image from "next/image";
import { personal } from "@/lib/data";
import { ArrowDown } from "@/components/site/ui";

export function About() {
  return (
    <section id="about" className="bg-sand py-[104px]">
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-4 label-mono text-dim">
          <span>About</span>
          <span>{personal.location}</span>
        </div>
        <p
          data-reveal
          className="mt-10 max-w-[1180px] font-display text-[clamp(32px,4vw,58px)] font-semibold leading-[1.12] tracking-[-0.03em] text-ink"
        >
          Hi, I&apos;m Daffa{" "}
          <span className="relative inline-block h-[1.05em] w-[1.5em] overflow-hidden rounded-full bg-sand-deep align-[-0.16em]">
            <Image src={personal.photo} alt={`Portrait of ${personal.name}`} fill sizes="90px" className="object-cover" />
          </span>{" "}
          a designer who turns complex briefs into interfaces that convert.{" "}
          <span className="text-[#857A6E]">
            Four years across fintech, SaaS and enterprise brands, from the first wireframe to the live page.
          </span>
        </p>
        <a
          href={personal.portfolio}
          target="_blank"
          rel="noopener noreferrer"
          className="arrow-host u-link mt-12 inline-flex min-h-11 items-center gap-2.5 font-display text-lg font-medium text-ink"
          data-reveal
        >
          Download my CV <ArrowDown />
        </a>
      </div>
    </section>
  );
}
