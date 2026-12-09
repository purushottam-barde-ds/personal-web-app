import type { Profile } from '../data/types.ts'
import { Section } from './Section.tsx'

export function About({ profile, number }: { profile: Profile; number: string }) {
  return (
    <Section id="about" number={number} title="About">
      <p className="max-w-3xl text-lg leading-relaxed text-slate">{profile.bio}</p>
    </Section>
  )
}
