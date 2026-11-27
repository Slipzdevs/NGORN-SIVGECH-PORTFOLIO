export default function ProjectFilter({ filters, value, onChange }) {
  return (
    <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
      {filters.map((f) => (
        <button key={f} onClick={() => onChange(f)} aria-pressed={value === f}
          className={`min-h-11 rounded-lg border px-4 text-sm transition-colors ${value === f ? "border-accent text-accent" : "border-line text-muted hover:text-fg"}`}>{f}</button>
      ))}
    </div>
  );
}
