import { site } from "../../data/site";
import GithubIcon from "./GithubIcon";
import { ArrowUp, Mail, Send } from "lucide-react";

const link = "inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-fg";
export default function Footer() {
  return (
    <footer className="border-t border-line py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-mono text-2xl font-bold">NGORN SIVGECH<span className="text-accent">.</span></p>
          <p className="mt-2 text-sm text-muted">Computer Science Student · Software Development</p>
          <p className="mt-6 text-xs text-muted">© {new Date().getFullYear()} {site.name}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6">
          <li><a className={link} href={site.github} target="_blank" rel="noreferrer"><GithubIcon size={16} />GitHub</a></li>
          <li><a className={link} href={`mailto:${site.email}`}><Mail size={16} />Email</a></li>
          <li><a className={link} href={site.telegram} target="_blank" rel="noreferrer"><Send size={16} />Telegram</a></li>
          <li><a className={link} href="#top"><ArrowUp size={16} />Back to top</a></li>
        </ul>
      </div>
    </footer>
  );
}
