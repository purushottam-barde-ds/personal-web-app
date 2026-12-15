import { getContactActions } from '../data/contactActions.ts'
import type { Profile } from '../data/types.ts'
import { ContactActions } from './ContactActions.tsx'

export function SideRail({ profile }: { profile: Profile }) {
  const actions = getContactActions(profile)
  if (actions.length === 0) return null

  return (
    <aside
      aria-label="Contact links"
      data-testid="side-rail"
      className="fixed bottom-0 left-4 z-40 hidden max-h-[calc(100dvh-5rem)] flex-col items-center gap-4 overflow-y-auto px-2 pt-2 md:flex lg:left-8"
    >
      <div className="flex flex-col items-center gap-1">
        <ContactActions actions={actions} variant="rail" />
      </div>
      <span aria-hidden="true" className="h-24 max-h-[max(0px,calc(100dvh-22rem))] w-px shrink-0 bg-slate/60" />
    </aside>
  )
}
