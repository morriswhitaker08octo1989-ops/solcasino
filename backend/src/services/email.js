import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export async function sendVerificationEmail(email, code) {
  if (!process.env.SMTP_HOST) {
    console.warn('SMTP not configured, skipping email send.');
    return;
  }
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: 'Sol Game Online • Код подтверждения',
    text: `Ваш код подтверждения: ${code}`
  });
}
