import { MapPin, Phone } from 'lucide-react'
import type { Profile } from '../data/types.ts'
import { GmailIcon } from './icons.tsx'
import { Section } from './Section.tsx'
import { SocialLinks } from './SocialLinks.tsx'

const contactActionClass =
  'grid size-12 shrink-0 place-items-center rounded-md border border-mint/30 bg-surface text-slate-light transition-[color,border-color,background-color,transform] hover:border-mint hover:bg-mint/10 hover:text-mint motion-safe:hover:-translate-y-1'

export function Contact({ profile, number }: { profile: Profile; number: string }) {
  const hasSocialLinks = !!(profile.social?.linkedin || profile.social?.youtube)

  if (!profile.contactPhone && !hasSocialLinks && !profile.googleMapsUrl && !profile.contactEmail) return null

  return (
    <Section id="contact" number={number} title="Contact Me">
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
        {profile.googleMapsUrl && (
          <a
            href="?view=map"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open embedded location map in a new tab"
            className={contactActionClass}
          >
            <MapPin className="size-5" aria-hidden="true" />
          </a>
        )}
        {profile.contactEmail && (
          <a
            href={`mailto:${profile.contactEmail}`}
            aria-label={`Email ${profile.name}`}
            className={contactActionClass}
          >
            <GmailIcon className="size-5" />
          </a>
        )}
      </div>
    </Section>
  )
}
