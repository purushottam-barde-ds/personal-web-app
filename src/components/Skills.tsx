import type { SkillGroup } from '../data/types.ts'
import { SkillIcon } from './icons.tsx'
import { LiftItem } from './Motion.tsx'
import { Section } from './Section.tsx'

export function Skills({ groups, number }: { groups?: SkillGroup[]; number: string }) {
  if (!groups?.length) return null

  return (
    <Section id="skills" number={number} title="Technical Skills">
      <div className="grid items-start gap-6 md:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title} className="rounded-lg border border-mint/20 bg-surface p-5 sm:p-6">
            <h3 className="font-mono text-lg text-mint">{group.title}</h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {group.skills.map((skill) => (
                <LiftItem
                  key={skill.name}
                  className="flex min-h-14 items-center gap-3 rounded-md border border-slate/20 bg-night px-3 py-2.5 text-left text-sm text-slate-light transition-colors hover:border-mint/60"
                >
                  <span className="grid size-8 shrink-0 place-items-center" aria-hidden="true">
                    <SkillIcon icon={skill.icon} className="size-6" />
                  </span>
                  <span className="min-w-0 leading-snug">{skill.name}</span>
                </LiftItem>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
