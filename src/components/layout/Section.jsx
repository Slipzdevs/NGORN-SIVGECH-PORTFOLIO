import useReveal from "../../hooks/useReveal";
export default function Section({
  id,
  index,
  label,
  title,
  wide = false,
  children,
}) {
  const ref = useReveal();
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-16 border-t border-line py-24 md:py-32"
    >
      <div ref={ref} className="reveal mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <header className={wide ? "md:col-span-12" : "md:col-span-4"}>
            <p className="font-mono text-xs tracking-widest text-accent">
              {index} / {label}
            </p>
            <h2
              id={`${id}-title`}
              className={`mt-4 text-4xl font-semibold uppercase leading-[1.05] tracking-tight md:text-5xl ${wide ? "max-w-2xl" : ""}`}
            >
              {title}
            </h2>
          </header>
          <div className={wide ? "md:col-span-12" : "md:col-span-8"}>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
