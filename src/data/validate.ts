import type { Profile } from './types.ts'

const SOCIAL_HOSTS = {
  linkedin: ['linkedin.com'],
  youtube: ['youtube.com', 'youtu.be'],
} as const

function hostMatches(host: string, allowed: readonly string[]): boolean {
  return allowed.some((domain) => host === domain || host.endsWith(`.${domain}`))
}

export function validateProfile(profile: Profile): string[] {
  const errors: string[] = []

  for (const field of ['name', 'designation', 'city', 'country', 'bio'] as const) {
    if (typeof profile[field] !== 'string' || profile[field].trim() === '') {
      errors.push(`"${field}" is required and must not be empty`)
    }
  }

  for (const network of ['linkedin', 'youtube'] as const) {
    const value = profile.social?.[network]
    if (value === undefined) continue
    let url: URL
    try {
      url = new URL(value)
    } catch {
      errors.push(`social.${network} is not a valid URL: ${value}`)
      continue
    }
    if (url.protocol !== 'https:') {
      errors.push(`social.${network} must use https: ${value}`)
    } else if (!hostMatches(url.hostname, SOCIAL_HOSTS[network])) {
      errors.push(`social.${network} must point to ${SOCIAL_HOSTS[network].join(' or ')}: ${value}`)
    }
  }

  if (profile.googleMapsUrl !== undefined) {
    let url: URL | undefined
    try {
      url = new URL(profile.googleMapsUrl)
    } catch {
      errors.push(`googleMapsUrl is not a valid URL: ${profile.googleMapsUrl}`)
    }
    if (url && (url.protocol !== 'https:' || url.hostname !== 'www.google.com' || !url.pathname.startsWith('/maps/'))) {
      errors.push(`googleMapsUrl must use https://www.google.com/maps/: ${profile.googleMapsUrl}`)
    }
  }

  if (profile.contactEmail !== undefined && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.contactEmail)) {
    errors.push(`contactEmail must be a valid email address: ${profile.contactEmail}`)
  }

  if (profile.dateOfBirth !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(profile.dateOfBirth)) {
    errors.push(`dateOfBirth must be in YYYY-MM-DD format: ${profile.dateOfBirth}`)
  }

  if (profile.contactPhone !== undefined && !/^\+\d{10,15}$/.test(profile.contactPhone.tel)) {
    errors.push(`contactPhone.tel must be in E.164 format (e.g. +919876543210): ${profile.contactPhone.tel}`)
  }

  return errors
}
