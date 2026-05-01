import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import Magnetic from './Magnetic'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Work' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-3 z-50 px-4"
    >
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/10 px-5 py-3 transition-all duration-500 ${
          scrolled ? 'bg-ink-900/70 backdrop-blur-2xl shadow-2xl shadow-black/40' : 'bg-white/[0.03] backdrop-blur-xl'
        }`}
      >
        <a href="#home" className="group flex items-center gap-2 text-sm font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-brand-violet to-brand-pink text-white shadow-glow">
            <span className="font-mono text-xs">EW</span>
          </span>
          <span className="hidden text-white sm:inline">Edmund<span className="text-brand-pink">.</span></span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative rounded-full px-4 py-2 text-sm font-medium text-ink-200 transition hover:text-white"
              >
                <span className="relative z-10">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <Magnetic strength={0.4}>
          <a href="#contact" className="hidden rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink-900 transition hover:scale-105 md:inline-block">
            Let's talk
          </a>
        </Magnetic>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-full p-2 text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <HiX size={22} /> : <HiMenu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-2 rounded-3xl border border-white/10 bg-ink-900/90 p-4 backdrop-blur-2xl md:hidden"
          >
            <ul className="space-y-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    onClick={() => setOpen(false)}
                    href={l.href}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-ink-100 hover:bg-white/5"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  onClick={() => setOpen(false)}
                  href="#contact"
                  className="mt-2 block rounded-2xl bg-white px-4 py-3 text-center text-sm font-semibold text-ink-900"
                >
                  Let's talk
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
