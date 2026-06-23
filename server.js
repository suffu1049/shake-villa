const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 4000;

/* ── Middleware ───────────────────────────────────────────────────────── */

app.use(cors({ origin: process.env.FRONTEND_ORIGIN || "http://localhost:3000" }));
app.use(express.json());

/* ── Rate Limiting ────────────────────────────────────────────────────── */

const reserveLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: "Too many reservation attempts. Please try again in 15 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
});

/* ── Nodemailer Transporter ──────────────────────────────────────────── */

const createTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return null;
  }
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

/* ── Email Templates ──────────────────────────────────────────────────── */

function customerEmailHTML({ name, email, phone, guests, date, time, requests }) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { margin: 0; padding: 0; background: #f5f5f5; font-family: 'Georgia', serif; }
    .container { max-width: 600px; margin: 30px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
    .header { background: #080c15; padding: 32px 40px; text-align: center; }
    .header h1 { color: #c9a96e; margin: 0; font-size: 28px; letter-spacing: 4px; font-weight: 400; }
    .header p { color: #94a3b8; margin: 8px 0 0; font-size: 13px; letter-spacing: 1px; text-transform: uppercase; }
    .divider { height: 2px; background: linear-gradient(to right, transparent, #c9a96e, transparent); margin: 0; }
    .body { padding: 40px; }
    .body h2 { color: #080c15; font-size: 22px; margin: 0 0 6px; font-weight: 400; }
    .body p { color: #64748b; font-size: 15px; line-height: 1.6; margin: 0 0 24px; }
    .details { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 20px 24px; }
    .details table { width: 100%; border-collapse: collapse; }
    .details td { padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
    .details td:first-child { color: #94a3b8; width: 100px; }
    .details td:last-child { color: #080c15; font-weight: 500; }
    .details tr:last-child td { border-bottom: none; }
    .footer { padding: 24px 40px; text-align: center; background: #f8fafc; border-top: 1px solid #e2e8f0; }
    .footer p { color: #94a3b8; font-size: 12px; margin: 4px 0; }
    .gold-text { color: #c9a96e; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>LUMIÈRE</h1>
      <p>Reservation Confirmation</p>
    </div>
    <div class="divider"></div>
    <div class="body">
      <h2>Dear ${name},</h2>
      <p>Thank you for choosing LUMIÈRE. Your reservation has been confirmed and we look forward to welcoming you.</p>
      <div class="details">
        <table>
          <tr><td>Date</td><td>${date}</td></tr>
          <tr><td>Time</td><td>${time}</td></tr>
          <tr><td>Guests</td><td>${guests} ${guests === "1" ? "guest" : "guests"}</td></tr>
          <tr><td>Email</td><td>${email}</td></tr>
          <tr><td>Phone</td><td>${phone}</td></tr>
          ${requests ? `<tr><td>Requests</td><td>${requests}</td></tr>` : ""}
        </table>
      </div>
      <p style="margin-top: 20px; font-size: 13px;">
        Need to make changes? Call us at <strong class="gold-text">+1 (555) 123-4567</strong>.
      </p>
    </div>
    <div class="footer">
      <p><strong class="gold-text">LUMIÈRE</strong> — Luxury Café &amp; Patisserie</p>
      <p>123 Elegance Avenue, New York, NY 10001</p>
      <p>Mon–Fri 7am–11pm · Sat–Sun 8am–12am</p>
    </div>
  </div>
</body>
</html>`;
}

function ownerEmailHTML({ name, email, phone, guests, date, time, requests }) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { margin: 0; padding: 0; background: #f5f5f5; font-family: Arial, sans-serif; }
    .container { max-width: 560px; margin: 30px auto; background: #ffffff; border-radius: 8px; overflow: hidden; }
    .header { background: #080c15; padding: 20px 30px; }
    .header h2 { color: #c9a96e; margin: 0; font-size: 18px; }
    .body { padding: 24px 30px; }
    .body table { width: 100%; border-collapse: collapse; }
    .body th, .body td { padding: 10px 12px; text-align: left; font-size: 13px; border-bottom: 1px solid #e2e8f0; }
    .body th { background: #f8fafc; color: #64748b; font-weight: 600; text-transform: uppercase; font-size: 11px; letter-spacing: 0.5px; }
    .body td { color: #080c15; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header"><h2>🔔 New Reservation — LUMIÈRE</h2></div>
    <div class="body">
      <table>
        <tr><th>Field</th><th>Details</th></tr>
        <tr><td>Name</td><td>${name}</td></tr>
        <tr><td>Email</td><td>${email}</td></tr>
        <tr><td>Phone</td><td>${phone}</td></tr>
        <tr><td>Date</td><td>${date}</td></tr>
        <tr><td>Time</td><td>${time}</td></tr>
        <tr><td>Guests</td><td>${guests}</td></tr>
        ${requests ? `<tr><td>Requests</td><td>${requests}</td></tr>` : ""}
      </table>
      <p style="margin-top: 16px; font-size: 12px; color: #94a3b8;">Reply-to: <a href="mailto:${email}">${email}</a></p>
    </div>
  </div>
</body>
</html>`;
}

/* ── Validation ───────────────────────────────────────────────────────── */

function validateReservation(body) {
  const { name, email, phone, guests, date, time } = body;
  const errors = [];

  if (!name || name.trim().length < 2) errors.push("Name is required (min 2 chars).");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Valid email is required.");
  if (!phone || phone.replace(/\s|-|\(|\)/g, "").length < 7) errors.push("Valid phone number is required.");
  if (!guests) errors.push("Number of guests is required.");
  if (!date) errors.push("Date is required.");
  else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(date) < today) errors.push("Date must be today or later.");
  }
  if (!time) errors.push("Time is required.");

  return errors;
}

/* ── Routes ───────────────────────────────────────────────────────────── */

// Health check
app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "LUMIÈRE Reservation API", version: "1.0.0" });
});

// Reservation endpoint
app.post("/api/reserve", reserveLimiter, async (req, res) => {
  try {
    const body = req.body;

    // Validate
    const errors = validateReservation(body);
    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(" ") });
    }

    const { name, email, phone, guests, date, time, requests } = body;

    // Send emails
    const transporter = createTransporter();

    if (transporter) {
      const customerHTML = customerEmailHTML({ name, email, phone, guests, date, time, requests });

      // 1. Customer confirmation
      await transporter.sendMail({
        from: `"LUMIÈRE" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Your Reservation at LUMIÈRE — Confirmed",
        html: customerHTML,
      });

      // 2. Owner notification
      if (process.env.OWNER_EMAIL) {
        const ownerHTML = ownerEmailHTML({ name, email, phone, guests, date, time, requests });
        await transporter.sendMail({
          from: `"LUMIÈRE Reservations" <${process.env.EMAIL_USER}>`,
          to: process.env.OWNER_EMAIL,
          replyTo: email,
          subject: `New Reservation: ${name} — ${date} at ${time}`,
          html: ownerHTML,
        });
      }
    }

    res.json({
      success: true,
      message: `Reservation confirmed for ${name} on ${date} at ${time} for ${guests} guest${guests > 1 ? "s" : ""}. A confirmation email has been sent to ${email}.`,
    });
  } catch (err) {
    console.error("Reservation error:", err);
    res.status(500).json({ error: "An unexpected error occurred. Please try again." });
  }
});

/* ── Error Handling Middleware ────────────────────────────────────────── */

app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error." });
});

/* ── Start Server ─────────────────────────────────────────────────────── */

app.listen(PORT, () => {
  console.log(`✧ LUMIÈRE Reservation API running on port ${PORT}`);
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn("⚠ EMAIL_USER / EMAIL_PASS not set — emails will be skipped.");
  }
});
