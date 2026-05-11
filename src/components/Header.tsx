import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, CakeSlice } from 'lucide-react'

const NAV = [
  { href: '#collection', label: 'קולקציה' },
  { href: '#about', label: 'אודות' },
  { href: '#stories', label: 'מה אומרים' },
  { href: '#project', label: 'פירוט הפרויקט' },
  { href: '#contact', label: 'יצירת קשר' },
] as const

export function Header() {
  const [open, setOpen] = useState(false)

  const closeMenu = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-chocolate/5 bg-cream-50/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2 rounded-lg outline-none ring-gold ring-offset-2 ring-offset-cream-50 focus-visible:ring-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-chocolate text-cream-50 shadow-sm transition group-hover:bg-chocolate-light">
            <CakeSlice className="h-5 w-5 text-gold" aria-hidden />
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight text-chocolate sm:text-xl">
            רגעים מתוקים
            <span className="mt-0.5 block font-accent text-[11px] font-semibold italic tracking-[0.32em] text-chocolate-light sm:text-[12px]">
              Sweet Moments
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-chocolate-light transition hover:text-chocolate"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#cta"
            className="hidden rounded-full border border-gold/70 bg-gradient-to-l from-gold/15 to-transparent px-4 py-2 text-sm font-semibold text-chocolate shadow-sm transition hover:border-gold md:inline-flex"
          >
            הזמינו עיצוב קונספט
          </a>
          <button
            type="button"
            className="inline-flex rounded-full border border-chocolate/10 bg-cream-100 p-2 text-chocolate md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'סגירת התפריט' : 'פתיחת התפריט'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="border-t border-chocolate/5 bg-cream-50 md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-xl px-3 py-2 text-[15px] font-medium text-chocolate hover:bg-cream-200"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#cta"
                onClick={closeMenu}
                className="mt-2 rounded-full bg-chocolate px-4 py-3 text-center text-sm font-semibold text-cream-50"
              >
                הזמינו עיצוב קונספט
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
