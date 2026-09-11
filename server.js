import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Gmail SMTP Transporter using Provided Credentials
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '465'),
  secure: true,
  auth: {
    user: process.env.SMTP_USER || 'tanveermalek587@gmail.com',
    pass: process.env.SMTP_PASS || 'eyseqfadumzmcdsq'
  }
});

// Verify Connection on Startup
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ Gmail SMTP Verification Error:', error);
  } else {
    console.log('✅ Gmail SMTP Transporter Connected & Ready (tanveermalek587@gmail.com)');
  }
});

// Send Email API Route
app.post('/api/send-email', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  const mailOptions = {
    from: `"Portfolio Contact - ${name}" <${process.env.SMTP_USER}>`,
    replyTo: email,
    to: process.env.RECEIVER_EMAIL || 'tanveermalek587@gmail.com',
    subject: `Portfolio Inquiry: ${subject} - From ${name}`,
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; padding: 25px; background-color: #08090B; color: #F5F5F5; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #222;">
        <div style="border-bottom: 2px solid #FF2D20; padding-bottom: 12px; margin-bottom: 20px;">
          <h2 style="color: #FF2D20; margin: 0; font-size: 22px;">New Website Inquiry Received</h2>
          <span style="font-size: 12px; color: #9CA3AF;">Tanveerhusen Malek Developer Portfolio</span>
        </div>

        <div style="margin-bottom: 15px;">
          <p style="margin: 5px 0;"><strong>Sender Name:</strong> ${name}</p>
          <p style="margin: 5px 0;"><strong>Sender Email:</strong> <a href="mailto:${email}" style="color: #FF2D20; text-decoration: none;">${email}</a></p>
          <p style="margin: 5px 0;"><strong>Subject:</strong> ${subject}</p>
        </div>

        <div style="background-color: #12151A; padding: 18px; border-radius: 8px; border-left: 4px solid #FF2D20; margin-top: 15px;">
          <h4 style="margin-top: 0; color: #FF2D20; font-size: 14px; text-transform: uppercase;">Message:</h4>
          <p style="white-space: pre-wrap; color: #F5F5F5; line-height: 1.6; margin-bottom: 0;">${message}</p>
        </div>

        <div style="margin-top: 25px; pt: 15px; border-top: 1px solid #333; font-size: 12px; color: #9CA3AF; text-align: center;">
          Sent via Gmail SMTP Server • Tanveerhusen Malek Portfolio
        </div>
      </div>
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✉️ Email dispatched via Gmail SMTP:', info.messageId);
    return res.status(200).json({
      success: true,
      message: 'Email delivered successfully via Gmail SMTP!',
      messageId: info.messageId
    });
  } catch (error) {
    console.error('❌ Failed to send email via Gmail SMTP:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to dispatch email via Gmail SMTP',
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 SMTP Backend API running on http://localhost:${PORT}`);
});
