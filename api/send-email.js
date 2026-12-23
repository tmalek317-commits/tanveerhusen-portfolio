import { handleContact } from '../server/contactMail.js';

/** Vercel function behind /api/send-email. Locally, server.js does the same job */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed.' });
  }

  let input;
  try {
    input = req.body;
  } catch {
    return res.status(400).json({ success: false, message: 'Invalid request.' });
  }

  const { status, body } = await handleContact(input, req.headers['x-real-ip'] ?? 'unknown');
  return res.status(status).json(body);
}
