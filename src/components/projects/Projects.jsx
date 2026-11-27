import { useMemo, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Section from "../layout/Section";
import ProjectCard from "./ProjectCard";
import ProjectFilter from "./ProjectFilter";
import ProjectDialog from "./ProjectDialog";
import GithubIcon from "../layout/GithubIcon";
import { projects } from "../../data/projects";
import { site } from "../../data/site";

const NAMED = ["Web", "Frontend", "Backend", "Database"];
const FILTERS = ["All", ...NAMED, "C#", "JavaScript", "Other"];
const matches = (p, f) =>
  f === "All" ||
  p.category === f ||
  p.technologies.includes(f) ||
  (f === "Other" && !NAMED.includes(p.category));
const STEPS = ["Plan", "Build", "Test", "Ship"];

function EmptyState() {
  return (
    <div className="rounded-lg border border-dashed border-line p-8 md:p-12">
      <ol className="flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-4">
        {STEPS.map((s, i) => (
          <li key={s} className="flex items-center gap-3 md:gap-4">
            <span
              className={`rounded-lg border px-5 py-3 font-mono text-sm uppercase tracking-widest ${i === 1 ? "border-accent text-accent" : "border-line text-muted"}`}
            >
              {s}
            </span>
            {i < STEPS.length - 1 && (
              <>
                <ArrowRight
                  size={16}
                  className="hidden text-muted md:block"
                  aria-hidden="true"
                />
                <ArrowDown
                  size={16}
                  className="text-muted md:hidden"
                  aria-hidden="true"
                />
              </>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-md text-muted">
        Projects appear here as I finish them. Work in progress and experiments
        live on GitHub.
      </p>
      <a
        href={site.github}
        target="_blank"
        rel="noreferrer"
        className="btn mt-6"
      >
        <GithubIcon size={16} />
        Follow on GitHub
        <ArrowUpRight size={16} />
      </a>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const available = useMemo(
    () => FILTERS.filter((f) => projects.some((p) => matches(p, f))),
    [],
  );
  const visible = projects.filter((p) => matches(p, filter));
  const sorted = [
    ...visible.filter((p) => p.featured),
    ...visible.filter((p) => !p.featured),
  ];

  return (
    <Section
      id="projects"
      index="03"
      label="PROJECTS"
      title="Building practical software, one project at a time."
      wide
    >
      {projects.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <ProjectFilter
            filters={available}
            value={filter}
            onChange={setFilter}
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {sorted.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                number={i + 1}
                featured={p.featured && i === 0}
                onOpen={setSelected}
              />
            ))}
          </div>
        </>
      )}
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
