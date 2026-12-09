import type { ReactNode } from 'react'
import { Reveal } from './Motion.tsx'

export function Section({
  id,
  number,
  title,
  children,
}: {
  id: string
  number: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-20 py-16 sm:py-20">
      <Reveal>
        <h2
          id={`${id}-heading`}
          className="flex items-center gap-3 font-mono text-2xl font-semibold text-slate-light sm:gap-4 sm:text-3xl"
        >
          <span className="text-mint">{number}.</span>{' '}
          <span>{title}</span>
          <span aria-hidden="true" className="h-px max-w-xs flex-1 bg-slate/30" />
        </h2>
        <div className="mt-8">{children}</div>
      </Reveal>
    </section>
  )
}
