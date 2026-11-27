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
      <ol className="relative grid gap-8 md:grid-cols-3 lg:grid-cols-6 md:gap-y-12">
        <span
          aria-hidden="true"
          className="absolute left-[19px] top-5 h-[calc(100%-2.5rem)] w-px bg-line md:hidden"
        />
        <span
          aria-hidden="true"
          className="absolute left-5 right-5 top-5 hidden h-px bg-line lg:block"
        />
        {learning.map((s, i) => (
          <li key={s.title} className="relative flex gap-4 md:block">
            <span
              className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-lg border bg-bg font-mono text-sm ${s.current ? "border-accent text-accent ring-4 ring-accent/15" : "border-line text-muted"}`}
            >
              {i + 1}
            </span>
            <div className="md:mt-4">
              <h3 className="font-semibold">{s.title}</h3>
              {s.current && (
                <p className="font-mono text-xs text-accent">Current stage</p>
              )}
              <p className="mt-1 text-sm text-muted">{s.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
