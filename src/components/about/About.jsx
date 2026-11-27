import { useState } from "react";
import Section from "../layout/Section";
import { profile } from "../../data/profile";
import { site } from "../../data/site";

export default function About() {
  const [imgOk, setImgOk] = useState(true);
  return (
    <Section id="about" index="01" label="ABOUT" title={profile.statement}>
      <div className="grid gap-8 sm:grid-cols-[auto_1fr] sm:items-start">
        {imgOk ? (
          <img
            src="/profile.JPG"
            alt={`Portrait of ${site.name}`}
            width="112"
            height="112"
            loading="lazy"
            onError={() => setImgOk(false)}
            className="h-35 w-28 rounded-lg border border-line object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="grid h-28 w-28 place-items-center rounded-lg border border-line bg-surface font-mono text-2xl text-accent"
          >
            NS
          </div>
        )}
        <p className="max-w-prose text-lg leading-relaxed text-muted">
          {profile.bio}
        </p>
      </div>
      <dl className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
        {profile.modules.map((m) => (
          <div key={m.label} className="bg-bg p-5">
            <dt className="font-mono text-xs uppercase tracking-widest text-muted">
              {m.label}
            </dt>
            <dd className="mt-2 font-medium">{m.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
