export default function SkillItem({ name, status }) {
  return (
    <li
      className="group flex items-center justify-between gap-3 rounded-lg border border-line px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
      title={status}
    >
      <span className="font-medium">{name}</span>
      <span className="font-mono text-[11px] text-muted transition-colors group-hover:text-accent">
        {status}
      </span>
    </li>
  );
}
