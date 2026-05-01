import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 mt-20">
      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* Big call-out */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-800 to-ink-900 p-10 md:p-16">
          <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-brand-violet/30 blur-[120px]" />
          <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-brand-pink/20 blur-[120px]" />
          <div className="relative grid items-center gap-6 md:grid-cols-[1fr,auto]">
            <div>
              <p className="font-display text-3xl italic text-ink-300 md:text-4xl">Have an idea?</p>
              <h3 className="mt-2 text-4xl font-bold leading-tight text-white md:text-6xl text-balance">
                Let's make it <span className="gradient-text">real.</span>
              </h3>
            </div>
            <a href={`mailto:${profile.email}`} className="btn-primary !px-8 !py-4 text-base">
              Start a conversation <FiArrowUpRight />
            </a>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-10 flex flex-col items-center justify-between gap-6 text-sm text-ink-400 md:flex-row">
          <p> {new Date().getFullYear()} {profile.name}. Crafted with React + Tailwind + a lot of caffeine.</p>
          <div className="flex items-center gap-3">
            {[
              { Icon: FiGithub, href: profile.socials.github, label: 'GitHub' },
              { Icon: FiLinkedin, href: profile.socials.linkedin, label: 'LinkedIn' },
              { Icon: FiMail, href: `mailto:${profile.email}`, label: 'Email' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-ink-200 transition hover:border-white/30 hover:text-white"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
