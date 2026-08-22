"use client";

import { useState } from "react";
import { university } from "@/lib/siteData";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Website inquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${university.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white/70 border border-teal-800/10 rounded-2xl p-6 space-y-4">
      <div>
        <label htmlFor="name" className="text-sm font-medium text-teal-800">Name</label>
        <input
          id="name"
          required
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-teal-800/15 bg-parchment/60 px-4 py-2.5 text-sm outline-none focus:border-gold-500"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium text-teal-800">Email</label>
        <input
          id="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-teal-800/15 bg-parchment/60 px-4 py-2.5 text-sm outline-none focus:border-gold-500"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-teal-800">Message</label>
        <textarea
          id="message"
          required
          rows={4}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-teal-800/15 bg-parchment/60 px-4 py-2.5 text-sm outline-none focus:border-gold-500"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-gold-500 hover:bg-gold-600 text-teal-900 font-semibold px-6 py-3 rounded-full text-sm transition-colors"
      >
        Send message
      </button>
      {sent && (
        <p className="text-xs text-teal-700">
          Opening your email client to send this — if nothing opens, email us directly at {university.email}.
        </p>
      )}
    </form>
  );
}
