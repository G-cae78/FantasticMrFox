"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "success" | "error";

const CONTACT_TO_EMAIL = "fabechydraulics@gmail.com";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const company = String(data.get("company") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      return;
    }

    const subject = `New enquiry from ${name}${company ? `, ${company}` : ""}`;
    const body = [
      "Enquiry source: Fabec Hydraulics website",
      "",
      `Name: ${name}`,
      `Company: ${company || "N/A"}`,
      `Email: ${email}`,
      `Phone: ${phone || "N/A"}`,
      "",
      message,
    ].join("\n");

    const mailtoUrl = `mailto:${CONTACT_TO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    try {
      window.location.href = mailtoUrl;
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-ink/15 bg-cream2 p-8">
        <h3 className="font-display text-xl font-semibold text-ink mb-2">
          Email draft opened.
        </h3>
        <p className="text-ink/70">
          We opened your default email app with your message pre-filled and ready to send.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block font-mono text-xs uppercase tracking-widest2 text-ink/70 mb-2">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full min-h-12 border border-ink/20 bg-cream px-4 py-3.5 text-ink focus:border-gold outline-none"
          />
        </div>
        <div>
          <label htmlFor="company" className="block font-mono text-xs uppercase tracking-widest2 text-ink/70 mb-2">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="w-full min-h-12 border border-ink/20 bg-cream px-4 py-3.5 text-ink focus:border-gold outline-none"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block font-mono text-xs uppercase tracking-widest2 text-ink/70 mb-2">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full min-h-12 border border-ink/20 bg-cream px-4 py-3.5 text-ink focus:border-gold outline-none"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block font-mono text-xs uppercase tracking-widest2 text-ink/70 mb-2">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="w-full min-h-12 border border-ink/20 bg-cream px-4 py-3.5 text-ink focus:border-gold outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block font-mono text-xs uppercase tracking-widest2 text-ink/70 mb-2">
          What do you need?
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Hose size, pressure rating, fittings, quantity, timeline..."
          className="w-full border border-ink/20 bg-cream px-4 py-3.5 text-ink focus:border-gold outline-none resize-none"
        />
      </div>

      {status === "error" && (
        <p className="text-rust text-sm">
          We could not open your email app. Please try again, or call us directly.
        </p>
      )}

      <button
        type="submit"
        className="w-full sm:w-auto bg-ink hover:bg-navy text-cream font-display uppercase tracking-widest2 text-sm px-7 py-3.5 transition-colors"
      >
        Send Message
      </button>
    </form>
  );
}
