import express from 'express'
import cors from 'cors'
import nodemailer from 'nodemailer'

const app = express()
app.use(cors())
app.use(express.json())

// Maildev default: SMTP on localhost:1025, Web UI on http://localhost:1080
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'localhost',
  port: Number(process.env.SMTP_PORT || 1025),
  secure: false
})

app.post('/api/contact', async (req, res) => {
  const { artisanEmail, senderName, subject, message } = req.body || {}

  if (!artisanEmail || !senderName || !subject || !message) {
    return res.status(400).json({ error: 'Champs requis manquants.' })
  }

  try {
    await transporter.sendMail({
      from: 'no-reply@trouve-ton-artisan.local',
      to: artisanEmail,
      subject: `[Trouve ton artisan] ${subject}`,
      text: `De: ${senderName}\n\n${message}`
    })
    return res.json({ ok: true })
  } catch (e) {
    return res.status(500).json({ error: 'Erreur lors de l’envoi.', details: String(e?.message || e) })
  }
})

const port = Number(process.env.SERVER_PORT || 5174)
app.listen(port, () => {
  console.log(`✅ API mail locale démarrée sur http://localhost:${port}`)
  console.log('➡️  Assure-toi que Maildev est lancé (SMTP 1025 / UI 1080).')
})
