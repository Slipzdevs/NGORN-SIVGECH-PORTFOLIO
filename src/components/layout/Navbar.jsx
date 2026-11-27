import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from "lucide-react";
import { site } from "../../data/site";
import useScrollSpy from "../../hooks/useScrollSpy";
import GithubIcon from "./GithubIcon";

const ids = site.nav.map((n) => n.id);
const iconBtn = "grid h-11 w-11 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:text-fg";

export default function Navbar({ dark, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef(null);
  const active = useScrollSpy(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); menuBtn.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 ${scrolled || open ? "border-line bg-bg/80 backdrop-blur-md" : "border-transparent"}`}>
      <nav aria-label="Primary" className={`mx-auto flex max-w-6xl items-center justify-between px-5 max-[320px]:px-3 transition-all duration-300 md:px-8 ${scrolled ? "h-14" : "h-16"}`}>
        <a href="#top" className="whitespace-nowrap font-mono text-lg font-bold tracking-tight max-[320px]:text-sm">NGORN SIVGECH<span className="text-accent">.</span></a>
        <ul className="hidden items-center gap-1 md:flex">
          {site.nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}
                className={`relative px-3 py-2 text-sm transition-colors hover:text-fg ${active === n.id ? "text-fg" : "text-muted"}`}>
                {n.label}
                <span className={`absolute inset-x-3 -bottom-0.5 h-px bg-accent transition-transform ${active === n.id ? "scale-x-100" : "scale-x-0"}`} />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub profile (opens in new tab)" className={`${iconBtn} hidden sm:grid`}><GithubIcon /></a>
          <button onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} className={iconBtn}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href={site.cv} download className="btn btn-primary ml-2 !hidden !min-h-9 md:!inline-flex"><Download size={15} />CV</a>
          <button ref={menuBtn} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"} className={`${iconBtn} md:hidden`}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-bg md:hidden">
        <ul className="mx-auto max-w-6xl px-5 py-3">
          {site.nav.map((n) => (
            <li key={n.id}><a href={`#${n.id}`} onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-between text-lg">{n.label}<ArrowUpRight size={16} className="text-muted" /></a></li>
          ))}
          <li className="pt-3"><a href={site.cv} download className="btn btn-primary w-full"><Download size={16} />Download CV</a></li>
        </ul>
      </div>
    </header>
  );
}
