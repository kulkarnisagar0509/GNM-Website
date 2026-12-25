import { Router } from "express";
import { sendMail } from "../src/lib/mail.js";
import { checkRateLimit } from "../src/lib/rate-limit.js";

/**
 * api.js — Express router that mirrors the original Next.js route handlers in
 * src/app/api/*. The validation, honeypot, rate-limiting and nodemailer logic
 * are preserved unchanged; only the request/response shape is adapted from
 * Web `Request`/`Response` to Express `req`/`res`.
 */

const router = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function row(label, value) {
  if (!value) return "";
  return `<tr><td style="padding:4px 12px 4px 0;color:#555;font-weight:600;vertical-align:top">${escapeHtml(
    label
  )}</td><td style="padding:4px 0;color:#111;white-space:pre-wrap">${escapeHtml(
    value
  )}</td></tr>`;
}

// Best-effort client IP (behind a proxy the real IP arrives in X-Forwarded-For).
function ip(req) {
  const xff = req.headers["x-forwarded-for"];
  if (xff) return xff.split(",")[0].trim();
  return req.headers["x-real-ip"] || req.ip || "unknown";
}

function rateLimited(req, res) {
  const rl = checkRateLimit(ip(req));
  if (!rl.ok) {
    res
      .status(429)
      .set("Retry-After", String(rl.retryAfterSec))
      .json({ ok: false, error: "Too many attempts. Please try again shortly." });
    return true;
  }
  return false;
}

/* ----------------------------- /api/contact ----------------------------- */
router.post("/contact", async (req, res) => {
  if (rateLimited(req, res)) return;

  const data = req.body || {};
  const name = (data.name || "").toString().trim();
  const email = (data.email || "").toString().trim();
  const message = (data.message || "").toString().trim();
  const company = (data.company || "").toString().trim(); // honeypot

  if (company) return res.json({ ok: true });

  if (!name || !message || !EMAIL_RE.test(email)) {
    return res
      .status(400)
      .json({ ok: false, error: "Please complete all fields with a valid email." });
  }

  const subject = `New GNM enquiry — ${name}`;
  const text = `New enquiry from globalnursementor.ca\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
  const html = `
    <h2>New enquiry from globalnursementor.ca</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}<br/>
       <strong>Email:</strong> ${escapeHtml(email)}</p>
    <h3>Message</h3>
    <p style="white-space:pre-wrap">${escapeHtml(message)}</p>`;

  try {
    await sendMail({ subject, text, html, replyTo: email });
    return res.json({ ok: true });
  } catch (err) {
    console.error("contact mail error:", err);
    return res
      .status(500)
      .json({ ok: false, error: "Sorry, we couldn't send your message. Please email us directly." });
  }
});

/* ----------------------------- /api/reserve ----------------------------- */
router.post("/reserve", async (req, res) => {
  if (rateLimited(req, res)) return;

  const data = req.body || {};
  const name = (data.name || "").toString().trim();
  const email = (data.email || "").toString().trim();
  const phone = (data.phone || "").toString().trim();
  const country = (data.country || "").toString().trim();
  const program = (data.program || "").toString().trim();
  const intake = (data.intake || "").toString().trim();
  const seats = (data.seats || "").toString().trim();
  const notes = (data.notes || "").toString().trim();
  const source = (data.source || "").toString().trim();
  const cta = (data.cta || "").toString().trim();
  const company = (data.company || "").toString().trim(); // honeypot

  if (company) return res.json({ ok: true });

  if (!name || !EMAIL_RE.test(email) || !phone || !country || !program) {
    return res.status(400).json({
      ok: false,
      error: "Please fill in your name, email, phone, country, and program of interest.",
    });
  }

  const subject = `New GNM seat reservation — ${name}`;
  const text = [
    "New seat reservation request from globalnursementor.ca",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Country: ${country}`,
    `Program interested in: ${program}`,
    intake && `Preferred intake/batch: ${intake}`,
    seats && `Number of seats: ${seats}`,
    notes && `Additional notes: ${notes}`,
    "",
    `Source: ${source || "(not set)"}`,
    `CTA: ${cta || "(not set)"}`,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <h2>New seat reservation request</h2>
    <p>From globalnursementor.ca</p>
    <table style="border-collapse:collapse;font-size:14px">
      ${row("Name", name)}
      ${row("Email", email)}
      ${row("Phone", phone)}
      ${row("Country", country)}
      ${row("Program interested in", program)}
      ${row("Preferred intake/batch", intake)}
      ${row("Number of seats", seats)}
      ${row("Additional notes", notes)}
      ${row("Source", source)}
      ${row("CTA", cta)}
    </table>`;

  try {
    await sendMail({ subject, text, html, replyTo: email });
    return res.json({ ok: true });
  } catch (err) {
    console.error("reserve mail error:", err);
    return res
      .status(500)
      .json({ ok: false, error: "Sorry, we couldn't submit your reservation. Please try again." });
  }
});

/* ---------------------------- /api/subscribe ---------------------------- */
router.post("/subscribe", async (req, res) => {
  if (rateLimited(req, res)) return;

  const data = req.body || {};
  const email = (data.email || "").toString().trim();
  const company = (data.company || "").toString().trim(); // honeypot

  if (company) return res.json({ ok: true });

  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
  }

  try {
    await sendMail({
      subject: "New GNM newsletter subscriber",
      text: `A new visitor subscribed to the GNM newsletter.\n\nEmail: ${email}`,
      html: `<p>A new visitor subscribed to the GNM newsletter.</p>
             <p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
    });
    return res.json({ ok: true });
  } catch (err) {
    console.error("subscribe mail error:", err);
    return res
      .status(500)
      .json({ ok: false, error: "Sorry, we couldn't subscribe you right now. Please try again." });
  }
});

/* ------------------------- /api/webinar-register ------------------------ */
router.post("/webinar-register", async (req, res) => {
  if (rateLimited(req, res)) return;

  const data = req.body || {};
  const name = (data.name || "").toString().trim();
  const email = (data.email || "").toString().trim();
  const phone = (data.phone || "").toString().trim();
  const country = (data.country || "").toString().trim();
  const interest = (data.interest || "").toString().trim();
  const message = (data.message || "").toString().trim();
  const source = (data.source || "").toString().trim();
  const cta = (data.cta || "").toString().trim();
  const company = (data.company || "").toString().trim(); // honeypot

  if (company) return res.json({ ok: true });

  if (!name || !EMAIL_RE.test(email) || !phone || !country) {
    return res
      .status(400)
      .json({ ok: false, error: "Please fill in your name, email, phone, and country." });
  }

  const subject = `New GNM webinar registration — ${name}`;
  const text = [
    "New webinar registration from globalnursementor.ca",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Country: ${country}`,
    interest && `Preferred program/interest: ${interest}`,
    message && `Message: ${message}`,
    "",
    `Source: ${source || "(not set)"}`,
    `CTA: ${cta || "(not set)"}`,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <h2>New webinar registration</h2>
    <p>From globalnursementor.ca</p>
    <table style="border-collapse:collapse;font-size:14px">
      ${row("Name", name)}
      ${row("Email", email)}
      ${row("Phone", phone)}
      ${row("Country", country)}
      ${row("Preferred program/interest", interest)}
      ${row("Message", message)}
      ${row("Source", source)}
      ${row("CTA", cta)}
    </table>`;

  try {
    await sendMail({ subject, text, html, replyTo: email });
    return res.json({ ok: true });
  } catch (err) {
    console.error("webinar-register mail error:", err);
    return res
      .status(500)
      .json({ ok: false, error: "Sorry, we couldn't submit your registration. Please try again." });
  }
});

export default router;