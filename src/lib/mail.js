import nodemailer from "nodemailer";

/**
 * mail.js — server-only nodemailer helper.
 *
 * SMTP credentials are read from process.env and never reach the client.
 * Required env vars: SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS.
 * Optional: CONTACT_FROM (defaults to SMTP_USER), CONTACT_TO (defaults to CONTACT_FROM).
 *
 *   Port 465 (SSL)  -> SMTP_SECURE=true
 *   Port 587 (STARTTLS) -> SMTP_SECURE=false
 *   Gmail: use an App Password (2FA on), not your account password.
 */

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const from = process.env.CONTACT_FROM || process.env.SMTP_USER;
const defaultTo = process.env.CONTACT_TO || from;

/**
 * Send a transactional email. Resolves to nodemailer's info object.
 * @param {{ to?: string, subject: string, text: string, html?: string, replyTo?: string }} opts
 */
export async function sendMail({ to, subject, text, html, replyTo }) {
  return transporter.sendMail({
    from,
    to: to || defaultTo,
    replyTo,
    subject,
    text,
    html,
  });
}