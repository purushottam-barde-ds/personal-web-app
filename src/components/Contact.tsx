import { Phone } from 'lucide-react'
import type { Profile } from '../data/types.ts'
import { Section } from './Section.tsx'
import { SocialLinks } from './SocialLinks.tsx'

const contactActionClass =
  'grid size-12 shrink-0 place-items-center rounded-md border border-mint/30 bg-surface text-slate-light transition-[color,border-color,background-color,transform] hover:border-mint hover:bg-mint/10 hover:text-mint motion-safe:hover:-translate-y-1'

export function Contact({ profile, number }: { profile: Profile; number: string }) {
  const hasSocialLinks = !!(profile.social?.linkedin || profile.social?.youtube)

  if (!profile.contactPhone && !hasSocialLinks) return null

  return (
    <Section id="contact" number={number} title="Contact Me">
      <div className="flex flex-col items-start gap-6">
        {profile.contactPhone && (
          <div>
            <p className="font-mono text-xs tracking-wide text-mint uppercase">Phone</p>
            <p className="mt-2 text-slate-light">
              {profile.contactPhone.name},{' '}
              <a
                href={`tel:${profile.contactPhone.tel}`}
                className="font-medium text-mint underline underline-offset-4"
              >
                {profile.contactPhone.display}
              </a>
            </p>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3" aria-label="Contact options">
          {profile.contactPhone && (
            <a
              href={`tel:${profile.contactPhone.tel}`}
              aria-label={`Call ${profile.contactPhone.name}`}
              className={contactActionClass}
            >
              <Phone className="size-5" aria-hidden="true" />
            </a>
          )}
          <SocialLinks social={profile.social} variant="contact-icon" />
        </div>
      </div>
    </Section>
  )
}
