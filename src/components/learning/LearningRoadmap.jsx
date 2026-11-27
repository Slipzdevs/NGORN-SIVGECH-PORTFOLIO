import Section from "../layout/Section";
import { learning } from "../../data/learning";

export default function LearningRoadmap() {
  return (
    <Section
      id="learning"
      index="05"
      label="LEARNING"
      title="Currently learning"
      wide
    >
      <ol className="relative grid gap-8 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-6 lg:gap-x-4">
        {/* Mobile vertical connector line */}
        <span
          aria-hidden="true"
          className="absolute left-[19px] top-5 h-[calc(100%-2.5rem)] w-px bg-line md:hidden"
        />
        {/* Desktop horizontal connector line — sits at the top behind step numbers */}
        <span
          aria-hidden="true"
          className="absolute left-5 right-5 top-5 hidden h-px bg-line lg:block"
        />
        {learning.map((s, i) => (
          <li key={s.title} className="relative flex gap-4 md:flex-col md:gap-0">
            <span
              className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-lg border bg-bg font-mono text-sm ${s.current ? "border-accent text-accent ring-4 ring-accent/15" : "border-line text-muted"}`}
            >
              {i + 1}
            </span>
            <div className="min-w-0 md:mt-4">
              <h3 className="font-semibold leading-snug">{s.title}</h3>
              {s.current && (
                <p className="font-mono text-xs text-accent">Current stage</p>
              )}
              <p className="mt-1 text-sm text-muted leading-snug">{s.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
