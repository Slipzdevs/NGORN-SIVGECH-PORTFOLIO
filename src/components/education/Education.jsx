import Section from "../layout/Section";
import { education } from "../../data/education";

export default function Education() {
  return (
    <Section id="education" index="04" label="EDUCATION" title="Academic path">
      <ol className="relative ml-2 border-l border-line">
        {education.map((e) => (
          <li key={e.year} className="relative pb-12 pl-8 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ${e.current ? "bg-accent ring-4 ring-accent/20" : "bg-muted"}`}
            />
            <p className="font-mono text-sm text-accent">
              {e.year}
              {e.current && " · Current"}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">
              {e.title}
            </h3>
            <p className="mt-1 text-muted">{e.place}</p>
            {e.note && <p className="mt-1 text-sm text-muted">{e.note}</p>}
          </li>
        ))}
      </ol>
    </Section>
  );
}
