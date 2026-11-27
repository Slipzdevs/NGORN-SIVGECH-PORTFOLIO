import { ArrowRight, Download } from "lucide-react";
import { profile } from "../../data/profile";
import { site } from "../../data/site";
import DeveloperTerminal from "./DeveloperTerminal";
import GithubIcon from "../layout/GithubIcon";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-14 px-5 md:px-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent sm:text-xs">{profile.eyebrow}</p>
          <h1 id="hero-title" className="mt-6 text-[2.5rem] font-semibold uppercase leading-[0.98] tracking-tighter sm:text-6xl lg:text-7xl">
            Building software.<br /><span className="text-muted">Learning continuously.</span>
          </h1>
          <p className="mt-8 text-lg font-medium">{site.name}</p>
          <p className="text-sm text-muted">{profile.role} · {profile.school}</p>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">{profile.intro}</p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn btn-primary">View Projects<ArrowRight size={16} /></a>
            <a href={site.cv} download className="btn"><Download size={16} />Download CV</a>
            <a href={site.github} target="_blank" rel="noreferrer" className="btn border-transparent text-muted hover:text-fg"><GithubIcon size={16} />GitHub</a>
          </div>
        </div>
        <div className="lg:col-span-5"><DeveloperTerminal /></div>
      </div>
    </section>
  );
}
