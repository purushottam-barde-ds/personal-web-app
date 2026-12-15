import { MapPin, Phone } from 'lucide-react'
import type { ContactAction } from '../data/contactActions.ts'
import { GmailIcon, LinkedInIcon, YouTubeIcon } from './icons.tsx'

const icons = {
  call: Phone,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
  map: MapPin,
  email: GmailIcon,
}

const contactActionClass =
  'grid size-12 shrink-0 place-items-center rounded-md border border-mint/30 bg-surface text-slate-light transition-[color,border-color,background-color,transform] hover:border-mint hover:bg-mint/10 hover:text-mint motion-safe:hover:-translate-y-1'

export function ContactActions({ actions, variant }: { actions: ContactAction[]; variant: 'contact' | 'rail' }) {
  return actions.map(({ key, href, label, newTab }) => {
    const Icon = icons[key]

    return (
      <button
        key={key}
        type="button"
        onClick={() => {
          if (newTab) window.open(href, '_blank', 'noopener,noreferrer')
          else window.location.href = href
        }}
        aria-label={label}
        className={
          variant === 'contact'
            ? `${contactActionClass} cursor-pointer`
            : 'grid size-10 shrink-0 cursor-pointer place-items-center text-slate transition hover:text-mint motion-safe:hover:-translate-y-1'
        }
      >
        <Icon className="size-5" aria-hidden="true" />
      </button>
    )
  })
}