import Section from "../layout/Section";
import SkillItem from "./SkillItem";
import { skills } from "../../data/skills";

export default function Skills() {
  return (
    <Section id="skills" index="02" label="SKILLS" title="Technical stack">
      <div className="divide-y divide-line border-y border-line">
        {skills.map((group, i) => (
          <div key={group.category} className="grid gap-4 py-6 lg:grid-cols-[10rem_1fr]">
            <h3 className="font-mono text-sm text-muted"><span className="text-accent">0{i + 1}</span> {group.category}</h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {group.items.map((s) => <SkillItem key={s.name} {...s} />)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
