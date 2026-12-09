import type { Profile } from '../data/types.ts'
import { SocialLinks } from './SocialLinks.tsx'

export function SideRail({ social }: { social: Profile['social'] }) {
  if (!social?.linkedin && !social?.youtube) return null

  return (
    <aside
      aria-label="Social links"
      data-testid="side-rail"
      className="fixed bottom-0 left-4 z-40 hidden flex-col items-center gap-4 md:flex lg:left-8"
    >
      <SocialLinks social={social} variant="icon" className="flex-col gap-1" />
      <span aria-hidden="true" className="h-24 w-px bg-slate/60" />
    </aside>
  )
}
