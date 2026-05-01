import { motion } from 'framer-motion'
import { FiDownload, FiMapPin } from 'react-icons/fi'
import { experience, profile } from '../data/portfolio'
import Magnetic from './Magnetic'

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="grid gap-12 lg:grid-cols-[1fr,2fr]">
        {/* Sticky title + CTA */}
        <div className="lg:sticky lg:top-32 lg:self-start">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow"
          >
            Journey
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="heading mt-5"
          >
            A short <span className="font-display italic text-brand-amber">story</span> so far.
          </motion.h2>
          <p className="subheading">A quick timeline of where I've been and where I'm growing.</p>

          <div className="mt-6 flex items-center gap-2 text-sm text-ink-300">
            <FiMapPin /> {profile.location}
          </div>

          <div className="mt-8">
            <Magnetic strength={0.3}>
              <a href={profile.resumeUrl} download className="btn-primary">
                <FiDownload /> Download résumé
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Timeline */}
        <ol className="relative space-y-6 border-l border-white/10 pl-8">
          {experience.map((e, i) => (
            <motion.li
              key={e.role}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="absolute -left-[7px] mt-6 grid h-3.5 w-3.5 place-items-center rounded-full bg-gradient-to-br from-brand-violet to-brand-pink shadow-glow ring-4 ring-ink-900" />
              <div className="glass-card">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">{e.role}</h3>
                  <span className="font-mono text-xs uppercase tracking-widest text-brand-violet">{e.period}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-ink-300">{e.company}</p>
                <ul className="mt-4 space-y-2">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-sm text-ink-200">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-pink" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
