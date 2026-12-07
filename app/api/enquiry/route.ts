import nodemailer from "nodemailer";
import { site } from "@/lib/site";

export const runtime = "nodejs";

type Payload = {
  subject?: string;
  replyTo?: string;
  fields?: Record<string, string | undefined>;
};

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let data: Payload;
  try {
    data = await req.json();
  } catch {
    return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const fields = Object.fromEntries(
    Object.entries(data.fields ?? {})
      .filter(([, v]) => typeof v === "string" && v.trim())
      .map(([k, v]) => [k.slice(0, 60), String(v).trim().slice(0, 2000)]),
  );
  if (!fields.Name || !fields.Phone) {
    return Response.json({ ok: false, message: "Name and phone are required." }, { status: 400 });
  }

  const to = process.env.ENQUIRY_TO || site.enquiryEmail;
  const subject = (data.subject || "New website enquiry").slice(0, 200);
  const replyTo = data.replyTo && /^\S+@\S+\.\S+$/.test(data.replyTo) ? data.replyTo : undefined;

  // ---- Option 1: Gmail / any SMTP (recommended) ---------------------------
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 465),
        secure: Number(process.env.SMTP_PORT || 465) === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });

      const rows = Object.entries(fields)
        .map(
          ([k, v]) =>
            `<tr><td style="padding:8px 14px;background:#f2ebdd;font-weight:600;vertical-align:top">${escape(k)}</td><td style="padding:8px 14px">${escape(v).replace(/\n/g, "<br>")}</td></tr>`,
        )
        .join("");

      await transporter.sendMail({
        from: `"${site.fullName} Website" <${process.env.SMTP_USER}>`,
        to,
        replyTo,
        subject,
        text: Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join("\n"),
        html: `<div style="font-family:Arial,sans-serif;color:#1d1b17"><h2 style="color:#0f3b2f">${escape(subject)}</h2><table style="border-collapse:collapse;border:1px solid #e5dccb">${rows}</table></div>`,
      });
      return Response.json({ ok: true });
    } catch (err) {
      console.error("[enquiry] SMTP send failed:", err);
      return Response.json(
        { ok: false, message: "Email could not be sent (SMTP error). Check SMTP_USER / SMTP_PASS in .env.local." },
        { status: 502 },
      );
    }
  }

  // ---- No SMTP configured ---------------------------------------------------
  // Development: log the enquiry so the form can be tested without sending anything anywhere.
  if (process.env.NODE_ENV !== "production") {
    const lines = Object.entries(fields).map(([k, v]) => `${k}: ${v}`);
    console.log("\n[enquiry] SMTP not configured, enquiry received:\n" + lines.join("\n") + "\n");
    return Response.json({ ok: true, delivered: false });
  }
  // Production: never silently drop a lead.
  console.error("[enquiry] SMTP_USER / SMTP_PASS are not set");
  return Response.json({ ok: false, message: "Email is not configured yet." }, { status: 503 });
}
