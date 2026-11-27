import { ArrowUpRight } from "lucide-react";
import Section from "../layout/Section";
import GithubIcon from "../layout/GithubIcon";
import { site } from "../../data/site";

export default function GitHub() {
  return (
    <Section
      id="github"
      index="06"
      label="GITHUB"
      title="Code lives on GitHub."
    >
      <p className="max-w-lg text-lg leading-relaxed text-muted">
        Repositories for completed projects, experiments, and learning are
        available on GitHub.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          <GithubIcon size={16} />
          View GitHub
        </a>
        <a
          href={site.githubRepos}
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          View Repositories
          <ArrowUpRight size={16} />
        </a>
      </div>
    </Section>
  );
}
