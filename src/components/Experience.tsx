import type { ExperienceEntry } from '../data/types.ts'
import { Section } from './Section.tsx'

export function Experience({ entries, number }: { entries?: ExperienceEntry[]; number: string }) {
  if (!entries?.length) return null

  return (
    <Section id="experience" number={number} title="Experience">
      <ol className="relative space-y-5 border-l border-mint/30 pl-6 sm:pl-8">
        {entries.map((entry) => (
          <li key={`${entry.title}-${entry.dates}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-2 size-2.5 rounded-full bg-mint ring-4 ring-night sm:-left-[39px]"
            />
            <article className="rounded-lg border border-mint/20 bg-surface p-5 sm:p-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="flex min-w-0 items-start gap-3">
                  {entry.logo && (
                    <span className="mt-1 grid h-10 w-24 shrink-0 place-items-center rounded-sm bg-white p-1">
                      <img
                        src={entry.logo.src}
                        alt={entry.logo.alt}
                        width={entry.logo.width}
                        height={entry.logo.height}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-contain"
                      />
                    </span>
                  )}
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold leading-snug text-slate-light">{entry.title}</h3>
                    {entry.employer && <p className="mt-1 text-slate-light">{entry.employer}</p>}
                  </div>
                </div>
                <p className="shrink-0 font-mono text-sm text-mint">{entry.dates}</p>
              </div>
              {entry.location && <p className="mt-2 text-sm text-slate">{entry.location}</p>}
              {entry.description && <p className="mt-3 leading-relaxed text-slate">{entry.description}</p>}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  )
}
