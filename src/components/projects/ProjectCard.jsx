import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import ProjectPlaceholder from "./ProjectPlaceholder";

export default function ProjectCard({ project, number, featured, onOpen }) {
  const [imgOk, setImgOk] = useState(Boolean(project.image));
  return (
    <article
      className={`group relative overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-accent ${featured ? "md:col-span-2 md:grid md:grid-cols-2" : ""}`}
    >
      <div
        className={`overflow-hidden ${featured ? "aspect-video md:aspect-auto" : "aspect-video"}`}
      >
        {imgOk ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            onError={() => setImgOk(false)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <ProjectPlaceholder />
        )}
      </div>
      <div className="flex flex-col p-6">
        <p className="font-mono text-xs text-accent">
          {String(number).padStart(2, "0")} · {project.category}
        </p>
        <h3 className="mt-3 text-xl font-semibold">
          <button
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-1 text-left after:absolute after:inset-0"
          >
            {project.title}
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <li
              key={t}
              className="rounded-md border border-line px-2 py-1 font-mono text-xs text-muted"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
