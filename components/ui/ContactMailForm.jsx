"use client";

import { useState } from "react";

/**
 * Not a real form submission — there is nowhere to send it to. This builds a
 * mailto: link from what's typed and hands off to the visitor's own email
 * app, prefilled. No network request, no fake "sent" state.
 */
export default function ContactMailForm({ email }) {
  const [name, setName] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const subject = `Message from ${name || "the Pranav Foundation website"}`;
    const bodyLines = [message, "", `Reply to: ${fromEmail}`];
    const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyLines.join("\n")
    )}`;
    window.location.href = mailto;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="contact-name" className="mb-1 block font-heading text-sm font-semibold text-ink-green">
          Your name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded border border-ink-green/15 bg-cream px-4 py-2.5 text-ink-green placeholder:text-ink-green/40 focus:border-leaf focus:outline-none"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1 block font-heading text-sm font-semibold text-ink-green">
          Your email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={fromEmail}
          onChange={(e) => setFromEmail(e.target.value)}
          className="w-full rounded border border-ink-green/15 bg-cream px-4 py-2.5 text-ink-green placeholder:text-ink-green/40 focus:border-leaf focus:outline-none"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1 block font-heading text-sm font-semibold text-ink-green">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-none rounded border border-ink-green/15 bg-cream px-4 py-2.5 text-ink-green placeholder:text-ink-green/40 focus:border-leaf focus:outline-none"
          placeholder="How can we help?"
        />
      </div>
      <button
        type="submit"
        className="btn-fill inline-flex w-full items-center justify-center gap-2 rounded bg-ink-green px-6 py-3 font-heading font-semibold text-cream sm:w-auto"
        style={{ "--btn-fill-bg": "#4BAE44", "--btn-fill-fg": "#1D2E23" }}
      >
        Open in your email app
        <span className="btn-arrow">→</span>
      </button>
      <p className="text-xs text-ink-green/50">
        This opens a draft in your own email app — nothing is sent from this page.
      </p>
    </form>
  );
}
