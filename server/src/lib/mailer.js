import nodemailer from 'nodemailer'

const {
  SMTP_HOST,
  SMTP_PORT = 587,
  SMTP_USER,
  SMTP_PASS,
  MAIL_FROM,
  MAIL_TO,
} = process.env

let cachedTransporter

function getTransporter() {
  if (cachedTransporter) return cachedTransporter

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.warn(
      ' SMTP env vars missing  using JSON transport (emails will be logged, not sent).',
    )
    cachedTransporter = nodemailer.createTransport({ jsonTransport: true })
    return cachedTransporter
  }

  cachedTransporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  })
  return cachedTransporter
}

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]))

export async function sendContactEmail({ name, email, message }) {
  const transporter = getTransporter()

  const html = `
    <h2>New portfolio contact message</h2>
    <p><strong>From:</strong> ${escape(name)} &lt;${escape(email)}&gt;</p>
    <p><strong>Message:</strong></p>
    <p style="white-space:pre-wrap">${escape(message)}</p>
    <hr />
    <small>Sent from FUTURE_FS_01 portfolio site</small>
  `

  const info = await transporter.sendMail({
    from: MAIL_FROM || `"Portfolio Contact" <${SMTP_USER || 'no-reply@example.com'}>`,
    to: MAIL_TO || SMTP_USER || 'edmundrwegasira@gmail.com',
    replyTo: `${name} <${email}>`,
    subject: `Portfolio: new message from ${name}`,
    text: `From: ${name} <${email}>\n\n${message}`,
    html,
  })

  if (info.message) console.log(' Email payload:', info.message.toString())
  return info
}
