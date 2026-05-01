import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiMapPin, FiSend, FiCheckCircle } from 'react-icons/fi'
import { profile } from '../data/portfolio'
import Magnetic from './Magnetic'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ state: 'idle', msg: '' })

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus({ state: 'loading', msg: '' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to send message')
      setStatus({ state: 'success', msg: 'Thanks! I will reply within 24h.' })
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus({ state: 'error', msg: err.message })
    }
  }

  return (
    <section id="contact" className="section">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="eyebrow">Contact</span>
        <h2 className="heading mt-5">Let's build something <span className="font-display italic text-brand-pink">remarkable.</span></h2>
        <p className="subheading mx-auto">
          Have a project, role, or wild idea? Drop a line — I usually reply within 24h.
        </p>
      </motion.div>

      <div className="relative mt-16 grid gap-6 lg:grid-cols-[1fr,1.2fr]">
        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card relative overflow-hidden"
        >
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand-violet/30 blur-[80px]" />
          <div className="absolute -bottom-10 -left-10 h-60 w-60 rounded-full bg-brand-pink/20 blur-[80px]" />
          <div className="relative space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-brand-violet">Reach out</p>
              <p className="mt-2 text-2xl font-semibold text-white">Always open to <span className="font-display italic text-brand-cyan">good conversations</span>.</p>
            </div>

            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/30 hover:bg-white/10"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-violet to-brand-pink shadow-glow">
                <FiMail className="text-white" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-ink-400">Email</p>
                <p className="text-sm font-medium text-white">{profile.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-cyan to-brand-green shadow-glow-cyan">
                <FiMapPin className="text-white" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-ink-400">Location</p>
                <p className="text-sm font-medium text-white">{profile.location}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={onSubmit}
          className="glass-card space-y-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <FloatingInput name="name" label="Your name" value={form.name} onChange={onChange} required />
            <FloatingInput name="email" type="email" label="Email" value={form.email} onChange={onChange} required />
          </div>
          <FloatingInput name="message" label="Tell me about your project..." value={form.message} onChange={onChange} required textarea />

          <div className="flex items-center justify-between gap-4 pt-2">
            <p className="text-xs text-ink-400">I'll never share your details. Promise.</p>
            <Magnetic strength={0.3}>
              <button
                type="submit"
                disabled={status.state === 'loading'}
                className="btn-primary disabled:opacity-60"
              >
                {status.state === 'loading' ? 'Sending...' : (<>Send message <FiSend /></>)}
              </button>
            </Magnetic>
          </div>

          {status.state === 'success' && (
            <div className="flex items-center gap-3 rounded-2xl border border-brand-green/30 bg-brand-green/10 px-4 py-3 text-sm text-brand-green">
              <FiCheckCircle /> {status.msg}
            </div>
          )}
          {status.state === 'error' && (
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {status.msg}
            </div>
          )}
        </motion.form>
      </div>
    </section>
  )
}

function FloatingInput({ name, label, value, onChange, required, type = 'text', textarea }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <label className="group relative block">
      <Tag
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        rows={textarea ? 5 : undefined}
        placeholder={label}
        className={`peer w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 ${textarea ? 'py-4' : 'py-3.5'} text-white placeholder-ink-400 outline-none backdrop-blur transition focus:border-brand-violet/50 focus:bg-white/10 focus:shadow-glow`}
      />
    </label>
  )
}
