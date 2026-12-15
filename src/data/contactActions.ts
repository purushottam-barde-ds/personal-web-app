import type { Profile } from './types.ts'

export type ContactAction = {
  key: 'call' | 'linkedin' | 'youtube' | 'map' | 'email'
  href: string
  label: string
  newTab?: boolean
}

export function getContactActions(profile: Profile): ContactAction[] {
  const actions: ContactAction[] = []

  if (profile.contactPhone) {
    actions.push({ key: 'call', href: `tel:${profile.contactPhone.tel}`, label: `Call ${profile.contactPhone.name}` })
  }
  if (profile.social?.linkedin) {
    actions.push({ key: 'linkedin', href: profile.social.linkedin, label: 'LinkedIn (opens in a new tab)', newTab: true })
  }
  if (profile.social?.youtube) {
    actions.push({ key: 'youtube', href: profile.social.youtube, label: 'YouTube (opens in a new tab)', newTab: true })
  }
  if (profile.googleMapsUrl) {
    actions.push({ key: 'map', href: '?view=map', label: 'Open embedded location map in a new tab', newTab: true })
  }
  if (profile.contactEmail) {
    actions.push({ key: 'email', href: `mailto:${profile.contactEmail}`, label: `Email ${profile.name}` })
  }

  return actions
}