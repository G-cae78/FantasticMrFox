// @ts-ignore nodemailer currently resolves without shipped type declarations in this setup.
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const MAIL_TO = process.env.CONTACT_TO_EMAIL || "fabechydraulics@gmail.com";
const MAIL_FROM = process.env.CONTACT_FROM_EMAIL || MAIL_TO;
const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;

function getMissingSmtpConfig() {
  const missing: string[] = [];
  if (!SMTP_HOST) missing.push("SMTP_HOST");
  if (!SMTP_USER) missing.push("SMTP_USER");
  if (!SMTP_PASS) missing.push("SMTP_PASS");
  return missing;
}

function createTransport() {
  const missing = getMissingSmtpConfig();
  if (missing.length > 0) {
    throw new Error(`SMTP configuration is missing: ${missing.join(", ")}`);
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

export async function POST(request: Request) {
  try {
    const missing = getMissingSmtpConfig();
    if (missing.length > 0) {
      return NextResponse.json(
        {
          error: `Contact form is not configured yet. Missing: ${missing.join(", ")}.`,
        },
        { status: 503 },
      );
    }

    const formData = await request.formData();
    const name = String(formData.get("name") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const transporter = createTransport();
    const subject = `New enquiry from ${name}${company ? `, ${company}` : ""}`;
    const text = [
      `Name: ${name}`,
      `Company: ${company || "N/A"}`,
      `Email: ${email}`,
      `Phone: ${phone || "N/A"}`,
      "",
      message,
    ].join("\n");

    await transporter.sendMail({
      from: MAIL_FROM,
      to: MAIL_TO,
      replyTo: email,
      subject,
      text,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form submission failed:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again shortly." },
      { status: 500 },
    );
  }
}
