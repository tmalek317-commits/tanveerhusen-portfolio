import express from 'express';
import { rateLimit } from 'express-rate-limit';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const requiredEnv = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'RECEIVER_EMAIL'];
const missingEnv = requiredEnv.filter((key) => !process.env[key]);
if (missingEnv.length > 0) {
  console.error(`❌ Missing environment variables: ${missingEnv.join(', ')}. See .env.example.`);
  process.exit(1);
}

const { SMTP_HOST, SMTP_USER, SMTP_PASS, RECEIVER_EMAIL } = process.env;
const SMTP_PORT = Number(process.env.SMTP_PORT);
const PORT = process.env.PORT || 3001;

// Keep in sync with the maxLength values in src/components/Contact.tsx
const MAX_LENGTHS = { name: 100, email: 254, subject: 150, message: 5000 };
const EMAIL_PATTERN = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/;

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const app = express();

// No CORS headers: the frontend calls this API from its own origin (via the Vite
// proxy in development), so browsers block other sites from posting to it.
app.use(express.json({ limit: '50kb' }));

const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: SMTP_PORT === 465,
  auth: { user: SMTP_USER, pass: SMTP_PASS }
});

// Verify Connection on Startup
transporter.verify((error) => {
  if (error) {
    console.error('❌ SMTP Verification Error:', error);
  } else {
    console.log('✅ SMTP Transporter Connected & Ready');
  }
});

const emailLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many messages sent. Please try again later.' }
});

// Send Email API Route
app.post('/api/send-email', emailLimiter, async (req, res) => {
  const fields = {};
  for (const [key, maxLength] of Object.entries(MAX_LENGTHS)) {
    const value = req.body?.[key];
    if (typeof value !== 'string' || !value.trim()) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }
    if (value.length > maxLength) {
      return res.status(400).json({ success: false, message: `The ${key} is too long (maximum ${maxLength} characters).` });
    }
    fields[key] = value.trim();
  }

  if (!EMAIL_PATTERN.test(fields.email)) {
    return res.status(400).json({ success: false, message: 'Invalid email address.' });
  }

  // Header values must stay on one line
  const name = fields.name.replace(/[\r\n]+/g, ' ');
  const subject = fields.subject.replace(/[\r\n]+/g, ' ');
  const { email, message } = fields;

  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    subject: escapeHtml(subject),
    message: escapeHtml(message)
  };

  const mailOptions = {
    from: { name: `Portfolio Contact - ${name}`, address: SMTP_USER },
    replyTo: email,
    to: RECEIVER_EMAIL,
    subject: `Portfolio Inquiry: ${subject} - From ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; padding: 25px; background-color: #08090B; color: #F5F5F5; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #222;">
        <div style="border-bottom: 2px solid #E6C785; padding-bottom: 12px; margin-bottom: 20px;">
          <h2 style="color: #E6C785; margin: 0; font-size: 22px;">New Website Inquiry Received</h2>
          <span style="font-size: 12px; color: #9CA3AF;">Tanveerhusen Malek Developer Portfolio</span>
        </div>

        <div style="margin-bottom: 15px;">
          <p style="margin: 5px 0;"><strong>Sender Name:</strong> ${safe.name}</p>
          <p style="margin: 5px 0;"><strong>Sender Email:</strong> <a href="mailto:${safe.email}" style="color: #E6C785; text-decoration: none;">${safe.email}</a></p>
          <p style="margin: 5px 0;"><strong>Subject:</strong> ${safe.subject}</p>
        </div>

        <div style="background-color: #12151A; padding: 18px; border-radius: 8px; border-left: 4px solid #E6C785; margin-top: 15px;">
          <h4 style="margin-top: 0; color: #E6C785; font-size: 14px; text-transform: uppercase;">Message:</h4>
          <p style="white-space: pre-wrap; color: #F5F5F5; line-height: 1.6; margin-bottom: 0;">${safe.message}</p>
        </div>

        <div style="margin-top: 25px; padding-top: 15px; border-top: 1px solid #333; font-size: 12px; color: #9CA3AF; text-align: center;">
          Sent from the Tanveerhusen Malek Portfolio contact form
        </div>
      </div>
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✉️ Email dispatched:', info.messageId);
    return res.status(200).json({ success: true, message: 'Email delivered successfully!' });
  } catch (error) {
    console.error('❌ Failed to send email:', error);
    return res.status(500).json({ success: false, message: 'Failed to send email.' });
  }
});

app.listen(PORT, (error) => {
  if (error) {
    console.error('❌ Could not start the email API:', error.message);
    process.exit(1);
  }
  console.log(`🚀 SMTP Backend API running on http://localhost:${PORT}`);
});
