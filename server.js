// =============================================
// JARVIS PORTFOLIO — EXPRESS BACKEND
// =============================================
'use strict';

const express    = require('express');
const nodemailer = require('nodemailer');
const rateLimit  = require('express-rate-limit');
const cors       = require('cors');
const path       = require('path');
const fs         = require('fs');
require('dotenv').config();

const app  = express();
const PORT = process.env.PORT || 3000;

// ── MIDDLEWARE ────────────────────────────────
<<<<<<< HEAD
// Trust Render/proxy so rate limiter reads real client IP (not Render's shared IP)
app.set('trust proxy', 1);
=======
>>>>>>> 14c856b14bfb2a6db8360e5c16058024499ff425
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || '*',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));

// Serve static frontend files
app.use(express.static(path.join(__dirname)));

// ── RATE LIMITING ────────────────────────────
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
<<<<<<< HEAD
  max: 10,                   // 10 submissions per IP per 15 min
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.headers['x-forwarded-for']?.split(',')[0].trim() || req.ip,
  message: {
    error: 'Too many messages sent. Please try again after 15 minutes.'
=======
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many requests from this IP — please try again after 15 minutes.'
>>>>>>> 14c856b14bfb2a6db8360e5c16058024499ff425
  }
});

// ── NODEMAILER TRANSPORTER ───────────────────
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// ── ROUTES ───────────────────────────────────

// POST /api/contact — Contact form
app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, email, message } = req.body;

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }
  if (name.length > 100 || email.length > 200 || message.length > 3000) {
    return res.status(400).json({ error: 'Field length exceeded.' });
  }

  console.log(`\nJARVIS: Incoming transmission from ${name} <${email}>`);
  console.log(`Message: ${message.substring(0, 100)}...`);

  // If email credentials are not configured, still return success (log only)
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('JARVIS: Email credentials not configured — logged to console only.');
    return res.json({
      success: true,
      message: 'Transmission logged. (Email SMTP not configured.)'
    });
  }

  try {
    // Email to portfolio owner
    await transporter.sendMail({
      from: `"JARVIS Portfolio" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `[Portfolio] New message from ${name}`,
      html: `
        <div style="font-family:monospace;background:#080c10;color:#e8f4ff;padding:30px;border:1px solid #00d4ff33;border-radius:8px;">
          <h2 style="color:#00d4ff;letter-spacing:3px;margin-bottom:20px;">JARVIS — INCOMING TRANSMISSION</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="color:#8ab4cc;padding:8px 0;border-bottom:1px solid #00d4ff22;width:120px;">FROM</td><td style="padding:8px 0;border-bottom:1px solid #00d4ff22;">${name}</td></tr>
            <tr><td style="color:#8ab4cc;padding:8px 0;border-bottom:1px solid #00d4ff22;">EMAIL</td><td style="padding:8px 0;border-bottom:1px solid #00d4ff22;"><a href="mailto:${email}" style="color:#00d4ff;">${email}</a></td></tr>
            <tr><td style="color:#8ab4cc;padding:8px 0;vertical-align:top;">MESSAGE</td><td style="padding:8px 0;">${message.replace(/\n/g, '<br>')}</td></tr>
          </table>
          <p style="color:#4a6a80;font-size:11px;margin-top:20px;">Sent via Priyanshu Raj's Portfolio — JARVIS v4.8.2</p>
        </div>
      `
    });

    // Auto-reply to sender
    await transporter.sendMail({
      from: `"Priyanshu Raj — JARVIS" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Transmission received — Priyanshu Raj',
      html: `
        <div style="font-family:monospace;background:#080c10;color:#e8f4ff;padding:30px;border:1px solid #00d4ff33;border-radius:8px;">
          <h2 style="color:#00d4ff;letter-spacing:3px;">JARVIS SYSTEM — AUTO REPLY</h2>
          <p style="margin:20px 0;">Hello <strong>${name}</strong>,</p>
          <p>Your message has been received and logged. I will respond within 24–48 hours.</p>
          <p style="margin-top:20px;color:#8ab4cc;">— Priyanshu Raj<br>ML Engineer / AI Developer<br>iworkwithpriyanshu@gmail.com</p>
          <p style="color:#4a6a80;font-size:11px;margin-top:20px;">JARVIS Portfolio v4.8.2 — All systems nominal.</p>
        </div>
      `
    });

    res.json({ success: true, message: 'Transmission successful.' });
  } catch (err) {
    console.error('JARVIS: Email error —', err.message);
    res.status(500).json({ error: 'Transmission failed. Please email directly: iworkwithpriyanshu@gmail.com' });
  }
});

// GET /api/resume — Serve resume PDF
app.get('/api/resume', (req, res) => {
  const resumePath = path.join(__dirname, 'resume.pdf');
  if (!fs.existsSync(resumePath)) {
    return res.status(404).json({ error: 'Resume file not found. Please add resume.pdf to the project root.' });
  }
  res.setHeader('Content-Disposition', 'attachment; filename="Priyanshu_Raj_Resume.pdf"');
  res.setHeader('Content-Type', 'application/pdf');
  res.sendFile(resumePath);
});

// GET /api/health — Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'JARVIS: All systems nominal.',
    version: '4.8.2',
    timestamp: new Date().toISOString()
  });
});

// Fallback — serve index.html for any unknown route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ── START SERVER ─────────────────────────────
app.listen(PORT, () => {
  console.log(`\n╔══════════════════════════════════════╗`);
  console.log(`║   JARVIS PORTFOLIO SERVER ONLINE     ║`);
  console.log(`║   http://localhost:${PORT}              ║`);
  console.log(`╚══════════════════════════════════════╝\n`);
});

module.exports = app;
