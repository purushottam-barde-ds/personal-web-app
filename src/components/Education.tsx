import { GraduationCap } from 'lucide-react'
import type { Education as EducationEntry } from '../data/types.ts'
import { Section } from './Section.tsx'

export function Education({ entries, number }: { entries?: EducationEntry[]; number: string }) {
  if (!entries?.length) return null

  return (
    <Section id="education" number={number} title="Education">
      <ul className="space-y-3">
        {entries.map((entry) => (
          <li
            key={entry.qualification}
            className="flex items-start gap-3 rounded-xl border border-mint/20 bg-surface p-4 text-slate-light"
          >
            <GraduationCap className="mt-0.5 size-5 shrink-0 text-mint" aria-hidden="true" />
            <span>
              {entry.qualification} <span className="font-mono text-mint">– {entry.year}</span>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
