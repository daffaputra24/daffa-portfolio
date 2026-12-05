import { achievements, education, skillGroups } from "@/lib/data";
import { Chip } from "@/components/site/ui";

export function Skills() {
  return (
    <section id="skills" className="wrap pb-[130px]">
      <div className="flex flex-wrap gap-x-16 gap-y-14">
        <div className="min-w-0 flex-[3_1_560px]">
          <h2 data-split className="mb-7 font-display text-[32px] font-semibold tracking-[-0.02em] text-ink">
            Tools &amp; skills
          </h2>
          <div data-reveal-group className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-x-8 gap-y-7">
            {skillGroups.map((g) => (
              <div key={g.group} data-reveal className="rule pt-3.5">
                <div className="mb-3.5 label-mono text-dim">{g.group}</div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <Chip key={i}>{i}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="education" className="min-w-0 flex-[2_1_380px]">
          <h2 data-split className="mb-7 font-display text-[32px] font-semibold tracking-[-0.02em] text-ink">
            Education
          </h2>
          <div className="rule pt-3.5" data-reveal>
            <div className="label-mono text-dim">
              {education.period.replace("–", " – ")} · GPA {education.gpa}
            </div>
            <div className="mt-2.5 font-display text-[22px] font-semibold text-ink">{education.degree}</div>
            <div className="mt-1 text-[17px] text-body">{education.school}</div>
          </div>
          <div className="mt-9 label-mono text-dim">Certifications &amp; achievements</div>
          <ul className="mt-2.5" data-reveal-group>
            {achievements.map((a) => (
              <li key={a.title} data-reveal className="rule flex justify-between gap-4 py-3.5 text-base leading-[1.45] text-body">
                <span>{a.title}</span>
                <span className="whitespace-nowrap font-mono text-[13px] text-dim">{a.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
