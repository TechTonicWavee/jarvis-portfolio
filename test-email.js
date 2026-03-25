const nodemailer = require('nodemailer');
require('dotenv').config();

console.log('--- JARVIS SMTP TEST ---');
console.log('EMAIL_USER:', process.env.EMAIL_USER);
console.log('EMAIL_PASS set:', process.env.EMAIL_PASS ? 'YES (' + process.env.EMAIL_PASS.length + ' chars)' : 'NO');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

transporter.verify(function (err, success) {
  if (err) {
    console.log('FAIL:', err.message);
  } else {
    console.log('SUCCESS: Gmail SMTP is working!');
  }
  process.exit(0);
});
