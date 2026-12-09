import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'

export interface NavItem {
  id: string
  label: string
  number: string
}

function NavLinks({ items, onNavigate, className }: { items: NavItem[]; onNavigate?: () => void; className: string }) {
  return (
    <ol className={className}>
      {items.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`} onClick={onNavigate} className="whitespace-nowrap text-slate transition-colors hover:text-mint">
            <span className="text-mint">{item.number}.</span> {item.label}
          </a>
        </li>
      ))}
    </ol>
  )
}

export function Navbar({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  const close = (returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) menuButtonRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return
    const drawer = drawerRef.current
    if (!drawer) return
    const focusables = () => [...drawer.querySelectorAll<HTMLElement>('a[href], button')]
    focusables()[0]?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return
      const list = focusables()
      const first = list[0]
      const last = list[list.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const onChange = () => desktop.matches && setOpen(false)
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-night/85 shadow-md shadow-black backdrop-blur">
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <a
            href="#top"
            className="grid size-10 place-items-center rounded-full border-2 border-mint font-mono text-sm font-bold text-mint transition-colors hover:bg-mint/10"
          >
            PB<span className="sr-only"> – back to top</span>
          </a>
          <NavLinks items={items} className="hidden items-center gap-4 font-mono text-[13px] md:flex lg:gap-8 lg:text-sm" />
          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            className="grid size-10 place-items-center rounded-md text-mint md:hidden"
          >
            <Menu className="size-7" aria-hidden="true" />
          </button>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div className="absolute inset-0 bg-night/70 backdrop-blur-sm" aria-hidden="true" onClick={() => close(true)} />
          <div
            id="mobile-menu"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute inset-y-0 right-0 flex w-[70%] flex-col bg-surface p-6 shadow-2xl shadow-black sm:w-[60%]"
          >
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => close(true)}
              className="grid size-10 place-items-center self-end rounded-md text-mint"
            >
              <X className="size-7" aria-hidden="true" />
            </button>
            <NavLinks
              items={items}
              onNavigate={() => close(false)}
              className="mt-10 flex flex-col items-center gap-8 font-mono text-lg"
            />
          </div>
        </div>
      )}
    </>
  )
}
