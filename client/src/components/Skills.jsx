import { motion } from 'framer-motion'
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiNodedotjs,
  SiExpress, SiMongodb, SiPostgresql, SiDocker, SiVercel,
  SiGit, SiPython, SiJavascript, SiPrisma, SiFigma,
} from 'react-icons/si'
import { skills } from '../data/portfolio'

const marqueeIcons = [
  { Icon: SiReact, name: 'React', color: '#61DAFB' },
  { Icon: SiNextdotjs, name: 'Next.js', color: '#fff' },
  { Icon: SiTypescript, name: 'TypeScript', color: '#3178C6' },
  { Icon: SiTailwindcss, name: 'Tailwind', color: '#38BDF8' },
  { Icon: SiNodedotjs, name: 'Node.js', color: '#5FA04E' },
  { Icon: SiExpress, name: 'Express', color: '#fff' },
  { Icon: SiMongodb, name: 'MongoDB', color: '#10AA50' },
  { Icon: SiPostgresql, name: 'Postgres', color: '#4169E1' },
  { Icon: SiDocker, name: 'Docker', color: '#2496ED' },
  { Icon: SiVercel, name: 'Vercel', color: '#fff' },
  { Icon: SiGit, name: 'Git', color: '#F05032' },
  { Icon: SiPython, name: 'Python', color: '#3776AB' },
  { Icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },
  { Icon: SiPrisma, name: 'Prisma', color: '#fff' },
  { Icon: SiFigma, name: 'Figma', color: '#F24E1E' },
]

export default function Skills() {
  const row = [...marqueeIcons, ...marqueeIcons]

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow"
        >
          Toolbox
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="heading mt-5"
        >
          The stack I <span className="font-display italic text-brand-violet">love</span> shipping with.
        </motion.h2>
      </div>

      {/* Marquee */}
      <div className="mt-16 overflow-hidden mask-fade-x">
        <div className="flex w-max animate-marquee gap-6">
          {row.map((s, i) => (
            <div
              key={i}
              data-cursor="hover"
              className="group flex h-20 min-w-[180px] items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-6 backdrop-blur transition hover:border-white/30 hover:bg-white/10"
            >
              <s.Icon size={28} style={{ color: s.color }} className="transition group-hover:scale-110" />
              <span className="font-medium text-white">{s.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Category cards */}
      <div className="mx-auto mt-16 grid max-w-7xl gap-4 px-6 md:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <motion.div
            key={g.group}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card group"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-widest text-brand-violet">
                {g.group}
              </h3>
              <span className="text-xs text-ink-400">0{i + 1}</span>
            </div>
            <ul className="space-y-2.5">
              {g.items.map((s) => (
                <li key={s} className="flex items-center gap-3 text-sm text-ink-200">
                  <span className="h-1 w-1 rounded-full bg-gradient-to-r from-brand-violet to-brand-pink" />
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
