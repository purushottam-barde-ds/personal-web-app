export type IconKey =
  | 'python'
  | 'langchain'
  | 'fastapi'
  | 'googlecloud'
  | 'docker'
  | 'github'
  | 'google'
  | 'mcp'
  | 'sparkles'
  | 'fileSearch'
  | 'message'
  | 'sliders'
  | 'layers'
  | 'grid'
  | 'search'
  | 'database'
  | 'gauge'
  | 'shield'
  | 'bot'
  | 'loop'
  | 'wrench'
  | 'cloud'

export interface ImageAsset {
  src: string
  alt: string
  width: number
  height: number
}

export interface Project {
  name: string
  category: string
  description: string
  contributions: string[]
  technologies?: string[]
  skills?: string[]
  link?: string
}

export interface Skill {
  name: string
  icon: IconKey
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}

export interface Education {
  qualification: string
  year: number
}

export interface ExperienceEntry {
  title: string
  dates: string
  employer?: string
  logo?: ImageAsset
  location?: string
  description?: string
}

export interface ContactPhone {
  name: string
  display: string
  /** E.164 format, e.g. +919876543210 */
  tel: string
}

export interface Profile {
  name: string
  designation: string
  city: string
  country: string
  bio: string
  quote?: string
  portrait?: ImageAsset
  social?: {
    linkedin?: string
    youtube?: string
  }
  googleMapsUrl?: string
  contactEmail?: string
  hometown?: {
    city: string
    state: string
  }
  /** ISO date, YYYY-MM-DD */
  dateOfBirth?: string
  contactPhone?: ContactPhone
  experience?: ExperienceEntry[]
  projects?: Project[]
  skills?: SkillGroup[]
  education?: Education[]
  professionalInterests?: string[]
  personalInterests?: string[]
  gallery?: ImageAsset[]
}
