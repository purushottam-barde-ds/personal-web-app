import { getContactActions } from '../data/contactActions.ts'
import type { Profile } from '../data/types.ts'
import { ContactActions } from './ContactActions.tsx'
import { Section } from './Section.tsx'

export function Contact({ profile, number }: { profile: Profile; number: string }) {
  const actions = getContactActions(profile)

  if (actions.length === 0) return null

  return (
    <Section id="contact" number={number} title="Contact Me">
      <div className="flex flex-wrap items-center gap-3" aria-label="Contact options">
        <ContactActions actions={actions} variant="contact" />
      </div>
    </Section>
  )
}
