
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import GithubIcon from "../layout/GithubIcon";

function Block({ title, children }) {
  return (
    <section className="mt-6">
      <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
        {title}
      </h3>
      <div className="mt-2 text-sm leading-relaxed text-muted">
        {children}
      </div>
    </section>
  );
}

const List = ({ items }) => (
  <ul className="list-disc space-y-1 pl-5">
    {items.map((item, index) => (
      <li key={`${item}-${index}`}>{item}</li>
    ))}
  </ul>
);

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;

    if (project && dialog && !dialog.open) {
      dialog.showModal();
    }

    if (!project && dialog?.open) {
      dialog.close();
    }
  }, [project]);

  const p = project;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) =>
        e.target === ref.current && ref.current.close()
      }
      aria-labelledby="project-dialog-title"
      aria-describedby="project-dialog-description"
      className="m-auto max-h-[88vh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-lg border border-line bg-surface p-0 text-fg backdrop:bg-black/60"
    >
      {p && (
        <div className="p-6 md:p-8">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-mono text-xs text-accent">
                  {p.category || "Project"}
                </p>

                {p.status && (
                  <span className="rounded-md border border-line px-2 py-1 font-mono text-[10px] text-muted">
                    {p.status}
                  </span>
                )}
              </div>

              <h2
                id="project-dialog-title"
                className="mt-2 text-2xl font-semibold"
              >
                {p.title || "Untitled Project"}
              </h2>
            </div>

            <button
              onClick={() => ref.current?.close()}
              aria-label="Close project details"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-line hover:border-accent"
            >
              <X size={18} />
            </button>
          </div>

          {/* Description */}
          <p
            id="project-dialog-description"
            className="mt-4 text-muted"
          >
            {p.longDescription || p.description || "No description available."}
          </p>

          {/* Optional project details */}
          {p.problem && (
            <Block title="Problem">{p.problem}</Block>
          )}

          {p.solution && (
            <Block title="Solution">{p.solution}</Block>
          )}

          {p.features?.length > 0 && (
            <Block title="Key features">
              <List items={p.features} />
            </Block>
          )}

          {p.technologies?.length > 0 && (
            <Block title="Tech stack">
              {p.technologies.join(" · ")}
            </Block>
          )}

          {/* {p.challenges?.length > 0 && (
            <Block title="Challenges">
              <List items={p.challenges} />
            </Block>
          )}

          {p.lessons?.length > 0 && (
            <Block title="What I learned">
              <List items={p.lessons} />
            </Block>
          )} */}

          {/* Project links */}
          {(p.github || p.demo) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.github && (
                <a
                  className="btn"
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon size={16} />
                  GitHub
                </a>
              )}

              {p.demo && (
                <a
                  className="btn btn-primary"
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live demo
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
