import type { Profile } from '../data/types.ts'
import { LinkedInIcon, YouTubeIcon } from './icons.tsx'

const networks = [
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedInIcon },
  { key: 'youtube', label: 'YouTube', Icon: YouTubeIcon },
] as const

export function SocialLinks({
  social,
  variant = 'pill',
  className = '',
}: {
  social: Profile['social']
  variant?: 'pill' | 'icon' | 'contact-icon'
  className?: string
}) {
  const links = networks.filter(({ key }) => social?.[key])
  if (links.length === 0) return null

  return (
    <ul className={`flex flex-wrap items-center gap-3 ${className}`}>
      {links.map(({ key, label, Icon }) => (
        <li key={key}>
          <a
            href={social![key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} (opens in a new tab)`}
            className={
              variant === 'contact-icon'
                ? 'grid size-12 shrink-0 place-items-center rounded-md border border-mint/30 bg-surface text-slate-light transition-[color,border-color,background-color,transform] hover:border-mint hover:bg-mint/10 hover:text-mint motion-safe:hover:-translate-y-1'
                : variant === 'icon'
                  ? 'grid size-10 place-items-center text-slate transition hover:text-mint motion-safe:hover:-translate-y-1'
                  : 'inline-flex items-center gap-2 rounded-full border border-mint/30 bg-surface px-4 py-2 font-mono text-xs text-slate-light transition-colors hover:border-mint hover:text-mint'
            }
          >
            <Icon className={variant === 'pill' ? 'size-4' : 'size-5'} />
            {variant === 'pill' && <span aria-hidden="true">{label}</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}
