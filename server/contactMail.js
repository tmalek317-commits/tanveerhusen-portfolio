import nodemailer from 'nodemailer';
import { contactEmailHtml, contactEmailText } from './contactEmail.js';

const REQUIRED_ENV = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'RECEIVER_EMAIL'];

// Keep in sync with the maxLength values in src/components/Contact.tsx
const MAX_LENGTHS = { name: 100, email: 254, subject: 150, message: 5000 };
const EMAIL_PATTERN = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/;

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map();

// Held in memory, so on Vercel each running instance keeps its own count
function isRateLimited(ip, now = Date.now()) {
  for (const [key, times] of recent) {
    const fresh = times.filter((time) => now - time < WINDOW_MS);
    if (fresh.length) recent.set(key, fresh);
    else recent.delete(key);
  }
  const times = recent.get(ip) ?? [];
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

export const missingEnv = () => REQUIRED_ENV.filter((key) => !process.env[key]);

let transporter;
export function getTransporter() {
  const port = Number(process.env.SMTP_PORT);
  transporter ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: true, // on port 587, refuse to send anything unencrypted
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    // Stay logged in between messages. Not on Vercel, where a paused function
    // would wake up holding a connection that Gmail has already closed
    pool: !process.env.VERCEL,
    maxConnections: 1,
    // Give up early so the visitor is not left waiting for the backup
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
  });
  return transporter;
}

const reply = (status, success, message) => ({ status, body: { success, message } });

/** Checks one contact form submission and emails it. Used by server.js and api/send-email.js */
export async function handleContact(input, ip, mailer) {
  if (isRateLimited(ip)) return reply(429, false, 'Too many messages sent. Please try again later.');

  const fields = {};
  for (const [key, maxLength] of Object.entries(MAX_LENGTHS)) {
    const value = input?.[key];
    if (typeof value !== 'string' || !value.trim()) return reply(400, false, 'All fields are required.');
    if (value.length > maxLength) return reply(400, false, `The ${key} is too long (maximum ${maxLength} characters).`);
    fields[key] = value.trim();
  }
  if (!EMAIL_PATTERN.test(fields.email)) return reply(400, false, 'Invalid email address.');

  // Header values must stay on one line
  fields.name = fields.name.replace(/[\r\n]+/g, ' ');
  fields.subject = fields.subject.replace(/[\r\n]+/g, ' ');

  try {
    const missing = missingEnv();
    if (!mailer && missing.length) {
      throw Object.assign(new Error(`Missing environment variables: ${missing.join(', ')}`), { code: 'MISSING_SETTINGS' });
    }
    await (mailer ?? getTransporter()).sendMail({
      from: { name: `${fields.name} (Portfolio)`, address: process.env.SMTP_USER },
      replyTo: { name: fields.name, address: fields.email },
      to: process.env.RECEIVER_EMAIL,
      // The visitor's own subject can be long, so it is shown inside the email instead
      subject: `New portfolio message from ${fields.name}`,
      text: contactEmailText(fields),
      html: contactEmailHtml(fields),
    });
    return reply(200, true, 'Email delivered successfully!');
  } catch (error) {
    console.error('Failed to send contact email:', error);
    const failure = reply(500, false, 'Failed to send email.');
    failure.body.code = error.code ?? 'UNKNOWN'; // such as EAUTH for a wrong password
    return failure;
  }
}
