import { motion } from 'framer-motion'
import { FiCode, FiServer, FiZap, FiGlobe } from 'react-icons/fi'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function About() {
  return (
    <section id="about" className="section">
      <motion.div
        initial="hidden" whileInView="show" viewport={{ once: true, margin: '-100px' }}
        variants={fadeUp}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="eyebrow">About</span>
        <h2 className="heading mt-5">A developer who treats <span className="font-display italic text-brand-pink">design</span> as seriously as <span className="font-display italic text-brand-cyan">code</span>.</h2>
        <p className="subheading mx-auto">
          I build full-stack web products end-to-end — from interface and animation down to APIs, data and deployment. I care deeply about polish, performance and the small details users feel but never see.
        </p>
      </motion.div>

      {/* Bento grid */}
      <div className="mt-16 grid auto-rows-[200px] gap-4 md:grid-cols-4">
        {/* Big stat */}
        <motion.div
          custom={0} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="glass-card md:col-span-2 md:row-span-2 relative overflow-hidden flex flex-col justify-end"
        >
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-violet/30 blur-[100px]" />
          <div className="absolute -bottom-10 -right-10 h-60 w-60 rounded-full bg-brand-pink/20 blur-[80px]" />
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-widest text-brand-violet">Mission</p>
            <p className="mt-3 text-3xl font-bold text-white md:text-4xl text-balance leading-tight">
              Make the web feel <span className="font-display italic text-brand-pink">delightful</span> again — one pixel, one millisecond at a time.
            </p>
          </div>
        </motion.div>

        {/* Frontend */}
        <motion.div
          custom={1} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="glass-card relative overflow-hidden"
        >
          <FiCode className="text-2xl text-brand-cyan" />
          <h3 className="mt-3 font-semibold text-white">Frontend craft</h3>
          <p className="mt-1 text-sm text-ink-300">React, animations, accessibility.</p>
        </motion.div>

        {/* Backend */}
        <motion.div
          custom={2} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="glass-card relative overflow-hidden"
        >
          <FiServer className="text-2xl text-brand-pink" />
          <h3 className="mt-3 font-semibold text-white">Backend APIs</h3>
          <p className="mt-1 text-sm text-ink-300">Node, Express, databases.</p>
        </motion.div>

        {/* Performance */}
        <motion.div
          custom={3} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="glass-card relative overflow-hidden"
        >
          <FiZap className="text-2xl text-brand-amber" />
          <h3 className="mt-3 font-semibold text-white">Performance</h3>
          <p className="mt-1 text-sm text-ink-300">Lighthouse 95+ obsession.</p>
        </motion.div>

        {/* Global */}
        <motion.div
          custom={4} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="glass-card relative overflow-hidden"
        >
          <FiGlobe className="text-2xl text-brand-green" />
          <h3 className="mt-3 font-semibold text-white">Remote-ready</h3>
          <p className="mt-1 text-sm text-ink-300">Async, async-first workflow.</p>
        </motion.div>

        {/* Years */}
        <motion.div
          custom={5} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}
          className="glass-card md:col-span-2 relative overflow-hidden flex items-center justify-between"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-ink-400">Experience</p>
            <p className="mt-2 text-5xl font-bold text-white">2<span className="text-brand-violet">+</span> yrs</p>
            <p className="mt-1 text-sm text-ink-300">Building production web apps</p>
          </div>
          <div className="hidden h-24 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent md:block" />
          <div className="hidden md:block">
            <p className="font-mono text-xs uppercase tracking-widest text-ink-400">Shipped</p>
            <p className="mt-2 text-5xl font-bold text-white">12<span className="text-brand-pink">+</span></p>
            <p className="mt-1 text-sm text-ink-300">Live projects & demos</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
