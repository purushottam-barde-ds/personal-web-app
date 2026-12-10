import type { ReactNode } from 'react'
import {
  siDocker,
  siFastapi,
  siGmail,
  siGithub,
  siGoogle,
  siGooglecloud,
  siLangchain,
  siModelcontextprotocol,
  siPython,
  siYoutube,
  type SimpleIcon,
} from 'simple-icons'
import {
  Bot,
  Cloud,
  Database,
  FileSearch,
  Gauge,
  Grid3x3,
  Layers,
  MessageSquare,
  RefreshCw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import type { IconKey } from '../data/types.ts'

const brandIcons: Partial<Record<IconKey, SimpleIcon>> = {
  python: siPython,
  langchain: siLangchain,
  fastapi: siFastapi,
  googlecloud: siGooglecloud,
  docker: siDocker,
  github: siGithub,
  google: siGoogle,
  mcp: siModelcontextprotocol,
}

const outlineIcons: Partial<Record<IconKey, LucideIcon>> = {
  sparkles: Sparkles,
  fileSearch: FileSearch,
  message: MessageSquare,
  sliders: SlidersHorizontal,
  layers: Layers,
  grid: Grid3x3,
  search: Search,
  database: Database,
  gauge: Gauge,
  shield: ShieldCheck,
  bot: Bot,
  loop: RefreshCw,
  wrench: Wrench,
  cloud: Cloud,
}

function contrastOnBlack(hex: string): number {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05) / 0.05
}

function BrandSvg({ icon, className, color }: { icon: SimpleIcon; className?: string; color?: string }) {
  const fill = color ?? (contrastOnBlack(icon.hex) < 3 ? '#ccd6f6' : `#${icon.hex}`)
  return (
    <svg viewBox="0 0 24 24" className={className} fill={fill} aria-hidden="true" focusable="false">
      <path d={icon.path} />
    </svg>
  )
}

export function SkillIcon({ icon, className = 'size-4' }: { icon: IconKey; className?: string }) {
  const brand = brandIcons[icon]
  if (brand) return <BrandSvg icon={brand} className={className} />
  const Outline = outlineIcons[icon] ?? Sparkles
  return <Outline className={`${className} text-mint`} strokeWidth={1.75} aria-hidden="true" focusable="false" />
}

export function YouTubeIcon({ className }: { className?: string }) {
  return <BrandSvg icon={siYoutube} className={className} color="currentColor" />
}

export function GmailIcon({ className }: { className?: string }): ReactNode {
  return <BrandSvg icon={siGmail} className={className} color="currentColor" />
}

// The LinkedIn logo is not in simple-icons, so a plain "in" badge is drawn here.
export function LinkedInIcon({ className }: { className?: string }): ReactNode {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      <rect width="24" height="24" rx="4" fill="currentColor" />
      <g fill="#fff">
        <rect x="5" y="9.5" width="3" height="9.5" />
        <circle cx="6.5" cy="6.25" r="1.75" />
        <path d="M10.5 9.5h2.9v1.35c.45-.85 1.55-1.6 3.1-1.6 3 0 3.5 1.95 3.5 4.5V19h-3v-4.6c0-1.1-.05-2.5-1.55-2.5s-1.95 1.2-1.95 2.45V19h-3z" />
      </g>
    </svg>
  )
}
