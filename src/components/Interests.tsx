import type { ImageAsset } from '../data/types.ts'
import { Section } from './Section.tsx'

function InterestGroup({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null
  return (
    <div className="rounded-xl border border-mint/20 bg-surface p-5">
      <h3 className="font-mono text-lg text-mint">{title}</h3>
      <ul className="mt-4 flex flex-wrap gap-2.5">
        {items.map((item) => (
          <li key={item} className="rounded-full border border-mint/30 px-3.5 py-1.5 text-sm text-slate-light">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Interests({
  professional,
  personal,
  number,
}: {
  professional?: string[]
  personal?: string[]
  number: string
}) {
  if (!professional?.length && !personal?.length) return null

  return (
    <Section id="interests" number={number} title="Interests">
      <div className="grid gap-6 md:grid-cols-2">
        <InterestGroup title="Professional interests" items={professional} />
        <InterestGroup title="Personal interests" items={personal} />
      </div>
    </Section>
  )
}

export function Gallery({ images, number }: { images?: ImageAsset[]; number: string }) {
  if (!images?.length) return null

  return (
    <Section id="gallery" number={number} title="Gallery">
      <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3">
        {images.map((image) => (
          <li key={image.src} className="aspect-4/5 overflow-hidden rounded-xl border border-mint/20 bg-surface">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-top transition-transform duration-500 motion-safe:hover:scale-105"
            />
          </li>
        ))}
      </ul>
    </Section>
  )
}
