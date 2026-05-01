import { motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import { projects } from '../data/portfolio'
import TiltCard from './TiltCard'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl"
        >
          <span className="eyebrow">Selected work</span>
          <h2 className="heading mt-5">Things I've <span className="font-display italic text-brand-cyan">built.</span></h2>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="max-w-md text-ink-300"
        >
          Real projects shipped during the Future Interns program — full-stack, production-grade, and live on GitHub.
        </motion.p>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3 perspective-1000">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <TiltCard className="h-full">
              <article
                data-cursor="hover"
                className="shimmer-border group relative h-full overflow-hidden"
              >
                <div className="relative flex h-full flex-col rounded-3xl bg-ink-800/60 p-1 backdrop-blur">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent opacity-60 transition group-hover:opacity-30" />
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute right-4 top-4 z-20 flex gap-2">
                      <a href={p.repo} target="_blank" rel="noreferrer" aria-label="GitHub repo"
                         className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20">
                        <FiGithub size={14} />
                      </a>
                      <a href={p.live} target="_blank" rel="noreferrer" aria-label="Live demo"
                         className="grid h-9 w-9 place-items-center rounded-full bg-white text-ink-900 transition hover:scale-110">
                        <FiArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm text-ink-300">{p.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tech.map((t) => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
