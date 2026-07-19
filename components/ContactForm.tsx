"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: data,
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-ink/15 bg-cream2 p-8">
        <h3 className="font-display text-xl font-semibold text-ink mb-2">
          Message sent.
        </h3>
        <p className="text-ink/70">
          Thanks for reaching out. We will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block font-mono text-xs uppercase tracking-widest2 text-ink/70 mb-2">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full border border-ink/20 bg-cream px-4 py-3 text-ink focus:border-gold outline-none"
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
            className="w-full border border-ink/20 bg-cream px-4 py-3 text-ink focus:border-gold outline-none"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block font-mono text-xs uppercase tracking-widest2 text-ink/70 mb-2">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full border border-ink/20 bg-cream px-4 py-3 text-ink focus:border-gold outline-none"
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
            className="w-full border border-ink/20 bg-cream px-4 py-3 text-ink focus:border-gold outline-none"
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
          className="w-full border border-ink/20 bg-cream px-4 py-3 text-ink focus:border-gold outline-none resize-none"
        />
      </div>

      {status === "error" && (
        <p className="text-rust text-sm">
          Something went wrong sending that. Try again, or call us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="bg-ink hover:bg-navy disabled:opacity-60 text-cream font-display uppercase tracking-widest2 text-sm px-7 py-3.5 transition-colors"
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
