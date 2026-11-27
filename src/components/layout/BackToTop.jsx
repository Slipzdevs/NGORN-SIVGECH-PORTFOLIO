import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <a href="#top" aria-label="Back to top" tabIndex={show ? 0 : -1}
      className={`fixed bottom-5 right-5 z-30 grid h-11 w-11 place-items-center rounded-lg border border-line bg-surface transition-all hover:border-accent ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}>
      <ArrowUp size={18} />
    </a>
  );
}
