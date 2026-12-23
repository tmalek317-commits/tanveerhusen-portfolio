import 'dotenv/config';
import tls from 'node:tls';
import express from 'express';
import { getTransporter, handleContact, missingEnv } from './server/contactMail.js';

// Contact form API for local development. On Vercel, api/send-email.js is used instead
const missing = missingEnv();
if (missing.length > 0) {
  console.error(`❌ Missing environment variables: ${missing.join(', ')}. See .env.example.`);
  process.exit(1);
}

// Also trust the certificates installed on this computer. Antivirus and office
// networks often add their own, and Gmail's connection is refused without them.
tls.setDefaultCACertificates?.([...tls.getCACertificates('default'), ...tls.getCACertificates('system')]);

const PORT = process.env.PORT || 3001;
const app = express();

// No CORS headers: the frontend calls this API from its own origin (via the Vite
// proxy in development), so browsers block other sites from posting to it.
app.use(express.json({ limit: '50kb' }));

app.post('/api/send-email', async (req, res) => {
  const { status, body } = await handleContact(req.body, req.ip);
  res.status(status).json(body);
});

getTransporter().verify((error) => {
  if (error) console.error('❌ SMTP Verification Error:', error.message);
  else console.log('✅ SMTP Transporter Connected & Ready');
});

app.listen(PORT, (error) => {
  if (error) {
    console.error('❌ Could not start the email API:', error.message);
    process.exit(1);
  }
  console.log(`🚀 SMTP Backend API running on http://localhost:${PORT}`);
});
