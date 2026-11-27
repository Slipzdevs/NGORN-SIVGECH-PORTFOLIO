import { profile } from "../../data/profile";
const t = profile.terminal;
const K = ({ children }) => <span className="text-accent">{children}</span>;
const S = ({ children }) => <span className="text-amber-600 dark:text-amber-300">{children}</span>;
const P = ({ children }) => <span className="text-sky-600 dark:text-sky-300">{children}</span>;

export default function DeveloperTerminal() {
  return (
    <div className="rounded-lg border border-line bg-surface shadow-2xl shadow-black/10 transition-transform duration-300 hover:-translate-y-1 dark:shadow-black/40" role="img" aria-label="Code panel describing Ngorn Sivgech as a Computer Science student focused on C#, .NET and backend development">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-line" />)}</div>
        <span className="font-mono text-xs text-muted">developer.js</span>
        <span className="flex items-center gap-2 font-mono text-xs text-muted"><span className="h-2 w-2 animate-pulse rounded-full bg-accent" />online</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 sm:text-sm" aria-hidden="true"><code>
        <K>const</K> developer = {"{"}{"\n"}
        {"  "}<P>name</P>: <S>"{t.name}"</S>,{"\n"}
        {"  "}<P>role</P>: <S>"{t.role}"</S>,{"\n"}
        {"  "}<P>focus</P>: [{t.focus.map((f, i) => <span key={f}><S>"{f}"</S>{i < t.focus.length - 1 ? ", " : ""}</span>)}],{"\n"}
        {"  "}<P>status</P>: <S>"{t.status}"</S>{"\n"}
        {"}"};<span className="cursor ml-1" />
      </code></pre>
    </div>
  );
}
