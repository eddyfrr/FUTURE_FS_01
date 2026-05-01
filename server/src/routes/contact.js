import { Router } from 'express'
import { sendContactEmail } from '../lib/mailer.js'

export const contactRouter = Router()

const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)

contactRouter.post('/', async (req, res) => {
  const { name, email, message } = req.body || {}

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email and message are required' })
  }
  if (typeof name !== 'string' || name.length > 100) {
    return res.status(400).json({ error: 'invalid name' })
  }
  if (!isEmail(email)) {
    return res.status(400).json({ error: 'invalid email' })
  }
  if (typeof message !== 'string' || message.length < 10 || message.length > 5000) {
    return res.status(400).json({ error: 'message must be between 10 and 5000 characters' })
  }

  try {
    await sendContactEmail({ name: name.trim(), email: email.trim(), message: message.trim() })
    res.json({ ok: true, message: 'Message sent successfully' })
  } catch (err) {
    console.error('Email send failed:', err)
    res.status(502).json({ error: 'Could not send message. Please try again later.' })
  }
})
