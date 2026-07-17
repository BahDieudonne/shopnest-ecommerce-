const nodemailer = require('nodemailer');

// Sends transactional emails (verification, password reset, order confirmation)
const sendEmail = async ({ to, subject, html }) => {
  // In development without real SMTP credentials, log instead of failing hard
  if (!process.env.EMAIL_HOST || !process.env.EMAIL_USER) {
    console.log('--- EMAIL (SMTP not configured, logging instead) ---');
    console.log(`To: ${to}\nSubject: ${subject}\n${html}`);
    console.log('-----------------------------------------------------');
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || '"ShopNest" <no-reply@shopnest.com>',
    to,
    subject,
    html
  });
};

module.exports = sendEmail;
