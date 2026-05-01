import { motion } from 'framer-motion'
import { FiArrowDown, FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { profile } from '../data/portfolio'
import Magnetic from './Magnetic'

const reveal = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-32 md:pt-40">
      <div className="relative mx-auto max-w-7xl px-6">
        {/* Eyebrow */}
        <motion.div initial="hidden" animate="show" custom={0} variants={reveal}
          className="flex justify-center">
          <div className="eyebrow">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-green" />
            </span>
            Available for new projects · 2026
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial="hidden" animate="show" custom={1} variants={reveal}
          className="mx-auto mt-8 max-w-5xl text-center text-balance text-5xl font-bold leading-[0.95] tracking-tight text-white md:text-8xl lg:text-[8rem]"
        >
          Crafting digital
          <br />
          <span className="font-display italic text-ink-300">experiences with</span>
          <br />
          <span className="gradient-text">soul & code.</span>
        </motion.h1>

        <motion.p
          initial="hidden" animate="show" custom={2} variants={reveal}
          className="mx-auto mt-8 max-w-2xl text-center text-lg text-ink-300 md:text-xl text-balance"
        >
          I'm <span className="text-white font-medium">{profile.name}</span> — a full-stack developer building fast, beautiful and human-centered web products with React, Node and modern tooling.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial="hidden" animate="show" custom={3} variants={reveal}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Magnetic strength={0.3}>
            <a href="#projects" className="btn-primary">View my work <FiArrowDown className="transition group-hover:translate-y-0.5" /></a>
          </Magnetic>
          <Magnetic strength={0.3}>
            <a href={profile.resumeUrl} download className="btn-ghost">
              <FiDownload /> Download CV
            </a>
          </Magnetic>
        </motion.div>

        {/* Social row */}
        <motion.div
          initial="hidden" animate="show" custom={4} variants={reveal}
          className="mt-8 flex items-center justify-center gap-3"
        >
          {[
            { Icon: FiGithub, href: profile.socials.github, label: 'GitHub' },
            { Icon: FiLinkedin, href: profile.socials.linkedin, label: 'LinkedIn' },
            { Icon: FiMail, href: `mailto:${profile.email}`, label: 'Email' },
          ].map(({ Icon, href, label }) => (
            <Magnetic key={label} strength={0.5}>
              <a
                href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-ink-200 backdrop-blur transition hover:border-white/30 hover:text-white"
              >
                <Icon />
              </a>
            </Magnetic>
          ))}
        </motion.div>

        {/* Floating code preview */}
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-20 max-w-3xl perspective-1000"
        >
          <div className="absolute -inset-x-10 -top-10 -bottom-20 rounded-full bg-brand-violet/30 blur-[100px]" />
          <div className="relative shimmer-border overflow-hidden">
            <div className="rounded-3xl bg-ink-800/80 backdrop-blur-2xl">
              {/* Window chrome */}
              <div className="flex items-center justify-between border-b border-white/5 px-5 py-3">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-500/80" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <span className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <span className="font-mono text-xs text-ink-400">~/portfolio/about.tsx</span>
                <span className="text-xs text-ink-400">●</span>
              </div>
              {/* Code */}
              <pre className="overflow-x-auto px-5 py-6 text-left font-mono text-[13px] leading-7 text-ink-200 md:text-sm">
<span className="text-pink-400">const</span> <span className="text-cyan-300">developer</span> <span className="text-pink-400">=</span> {'{'}{'\n'}
{'  '}<span className="text-cyan-300">name</span>: <span className="text-amber-200">'{profile.name}'</span>,{'\n'}
{'  '}<span className="text-cyan-300">role</span>: <span className="text-amber-200">'{profile.title}'</span>,{'\n'}
{'  '}<span className="text-cyan-300">stack</span>: [<span className="text-amber-200">'React'</span>, <span className="text-amber-200">'Node.js'</span>, <span className="text-amber-200">'TypeScript'</span>],{'\n'}
{'  '}<span className="text-cyan-300">passions</span>: [<span className="text-amber-200">'design'</span>, <span className="text-amber-200">'performance'</span>, <span className="text-amber-200">'craft'</span>],{'\n'}
{'  '}<span className="text-cyan-300">availableForHire</span>: <span className="text-purple-300">true</span>,{'\n'}
{'  '}<span className="text-cyan-300">superpower</span>: <span className="text-pink-400">async</span> () <span className="text-pink-400">{'=>'}</span> <span className="text-amber-200">'shipping fast 🚀'</span>,{'\n'}
{'}'}<span className="animate-pulse text-white">|</span>
              </pre>
            </div>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-16 flex flex-col items-center gap-2 text-ink-400"
        >
          <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="h-8 w-[1px] bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
