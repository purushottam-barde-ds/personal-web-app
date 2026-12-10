import { ExternalLink } from 'lucide-react'
import type { Project } from '../data/types.ts'
import { LiftItem } from './Motion.tsx'
import { Section } from './Section.tsx'

export function Projects({ projects, number }: { projects?: Project[]; number: string }) {
  if (!projects?.length) return null

  return (
    <Section id="projects" number={number} title="Projects">
      <ul className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => {
          const projectLabels = [...(project.technologies ?? []), ...(project.skills ?? [])]

          return (
            <LiftItem
              key={project.name}
              className="flex flex-col rounded-xl border border-mint/20 bg-surface p-6 transition-[border-color,box-shadow] hover:border-mint/50 hover:shadow-[0_10px_30px_-15px_rgba(100,255,218,0.35)]"
            >
              <p className="font-mono text-xs tracking-wide text-mint uppercase">{project.category}</p>
              <h3 className="mt-1 text-xl font-semibold text-slate-light">{project.name}</h3>
              <p className="mt-2 text-slate">{project.description}</p>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-slate marker:text-mint">
                {project.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {projectLabels.length ? (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Technologies and skills used in ${project.name}`}>
                  {projectLabels.map((label, labelIndex) => (
                    <li key={`${label}-${labelIndex}`} className="rounded-full bg-mint/10 px-3 py-1 font-mono text-xs text-mint">
                      {label}
                    </li>
                  ))}
                </ul>
              ) : null}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 self-start font-mono text-sm text-mint underline underline-offset-2"
                >
                  View project
                  <ExternalLink className="size-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </LiftItem>
          )
        })}
      </ul>
    </Section>
  )
}
