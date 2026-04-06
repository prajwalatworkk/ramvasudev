import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const mailEnv = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "MAIL_TO"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const digitsOnly = (value: string) => value.replace(/\D/g, "");

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const lead = {
      name: clean(body.name),
      phone: digitsOnly(clean(body.phone)),
      email: clean(body.email),
      problemType: clean(body.problemType),
      preferredContact: clean(body.preferredContact) || "Call",
      message: clean(body.message),
      source: clean(body.source) || "astrovasudev-landing",
      pagePath: clean(body.pagePath),
      referrer: clean(body.referrer),
      website: clean(body.website)
    };

    if (lead.website) {
      return NextResponse.json({ ok: true, message: "Your request has been received." });
    }

    if (!lead.name || !lead.phone || !lead.problemType) {
      return NextResponse.json(
        { error: "Name, phone number, and problem type are required." },
        { status: 400 }
      );
    }

    if (lead.phone.length < 10 || lead.phone.length > 13) {
      return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
    }

    if (lead.email && !emailPattern.test(lead.email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const sheetUrl = process.env.GOOGLE_APPS_SCRIPT_URL ?? process.env.SHEET_WEBHOOK_URL;
    if (!sheetUrl) {
      return NextResponse.json(
        { error: "Missing GOOGLE_APPS_SCRIPT_URL or SHEET_WEBHOOK_URL." },
        { status: 500 }
      );
    }

    const submittedAt = new Date().toISOString();
    const payload = { ...lead, submittedAt };

    const sheetResponse = await fetch(sheetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store"
    });

    const sheetBody = await sheetResponse.text().catch(() => "");

    if (!sheetResponse.ok || sheetBody.includes('"ok":false')) {
      return NextResponse.json(
        { error: "Sheet request failed.", details: sheetBody.slice(0, 200) },
        { status: 502 }
      );
    }

    const missingMail = mailEnv.filter((key) => !process.env[key]);
    if (missingMail.length === 0) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      });

      const rows = [
        ["Name", lead.name],
        ["Phone", lead.phone],
        ["Email", lead.email],
        ["Problem Type", lead.problemType],
        ["Preferred Contact", lead.preferredContact],
        ["Source", lead.source],
        ["Page", lead.pagePath],
        ["Referrer", lead.referrer],
        ["Submitted", submittedAt]
      ].filter(([, value]) => value);

      const html = `
        <h2>New AstroVasudev Lead</h2>
        ${rows
          .map(
            ([label, value]) =>
              `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(String(value))}</p>`
          )
          .join("")}
        ${
          lead.message
            ? `<p><strong>Message:</strong><br />${escapeHtml(lead.message).replaceAll("\n", "<br />")}</p>`
            : ""
        }
      `;

      const text = [
        "New AstroVasudev Lead",
        ...rows.map(([label, value]) => `${label}: ${value}`),
        lead.message ? `Message: ${lead.message}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      await transporter.sendMail({
        from: process.env.MAIL_FROM ?? `AstroVasudev <${process.env.SMTP_USER}>`,
        to: process.env.MAIL_TO,
        replyTo: lead.email || undefined,
        subject: `New AstroVasudev Lead - ${lead.name}`,
        text,
        html
      });
    }

    return NextResponse.json({
      ok: true,
      message: "Thanks. We will contact you shortly."
    });
  } catch {
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}
