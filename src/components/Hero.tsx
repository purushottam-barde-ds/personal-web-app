import Typewriter from 'typewriter-effect'
import { useReducedMotion } from 'motion/react'
import { MapPin, Quote } from 'lucide-react'
import type { Profile } from '../data/types.ts'
import { HeroParticles } from './HeroParticles.tsx'

export function Hero({ profile }: { profile: Profile }) {
  const reduce = useReducedMotion()
  const { name, designation, city, country, quote, portrait } = profile

  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-[100svh] items-center pt-24 pb-12">
      {!reduce && <HeroParticles />}
      <div className="relative z-10 flex w-full flex-col-reverse items-center gap-10 md:flex-row md:justify-between md:gap-12">
        <div className="min-w-0 text-center md:text-left">
          <p className="font-mono text-mint">Hi, I am</p>
          <h1 className="mt-3 text-4xl leading-tight font-bold text-slate-light sm:text-5xl lg:text-6xl">{name}</h1>
          <div className="mt-4 text-xl font-semibold text-slate sm:text-2xl">
            I'm a{' '}
            <span className="text-mint">
              {reduce ? (
                designation
              ) : (
                <>
                  <span className="sr-only">{designation}</span>
                  <span aria-hidden="true">
                    <Typewriter
                      options={{ delay: 70, cursor: '|' }}
                      onInit={(typewriter) => {
                        typewriter.typeString(designation).start()
                      }}
                    />
                  </span>
                </>
              )}
            </span>
          </div>
          <p className="mt-3 inline-flex items-center gap-1.5 text-slate">
            <MapPin className="size-4 text-mint" aria-hidden="true" />
            <span>
              {city}, {country}
            </span>
          </p>
          {quote && (
            <blockquote className="mx-auto mt-6 max-w-xl rounded-r-md border-l-2 border-mint bg-mint/5 py-3 pr-4 pl-4 text-left md:mx-0">
              <Quote className="mb-1 size-4 text-mint" aria-hidden="true" />
              <p className="text-lg text-slate-light italic">{quote}</p>
            </blockquote>
          )}
        </div>
        {portrait && (
          <div className="relative shrink-0">
            <div aria-hidden="true" className="absolute -inset-4 rounded-full bg-mint/20 blur-2xl" />
            <img
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              fetchPriority="high"
              className="relative size-52 rounded-full object-cover object-top shadow-[0_0_40px_rgba(100,255,218,0.25)] ring-2 ring-mint/60 sm:size-64 lg:size-80"
            />
          </div>
        )}
      </div>
    </section>
  )
}
