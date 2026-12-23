"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { SITE_META } from "@/data/site";

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  topic: "Collaboration",
  message: "",
};

const TOPICS = [
  "Collaboration",
  "AI / Product Conversation",
  "Internship / Opportunity",
  "Speaking / Community",
  "General Note",
];

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitted, setSubmitted] = useState(false);

  const validate = (values: FormState) => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!values.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!values.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (values.message.trim().length < 12) {
      nextErrors.message = "Please share a short note (at least 12 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSubmitted(true);
  };

  if (submitted) {
    const mailtoHref = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
      `[${form.topic}] Note from ${form.name}`
    )}&body=${encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    )}`;

    return (
      <div
        role="status"
        aria-live="polite"
        className="space-y-6 border border-border bg-surface p-8 sm:p-10"
      >
        <div className="flex items-center gap-3 text-accent">
          <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
          <span className="text-mono-label">Draft Ready</span>
        </div>
        <h2 className="font-editorial text-3xl text-fg sm:text-4xl">
          Thanks, {form.name}.
        </h2>
        <p className="max-w-[52ch] text-sm leading-relaxed text-fg-muted sm:text-base">
          This contact form is currently running client-side only — no message
          was stored on a server. You can open your pre-filled email draft
          directly below or reset the form.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 border border-fg bg-fg px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-bg transition-colors hover:border-accent hover:bg-accent hover:text-[#f6f4ef]"
          >
            <span>Open in email client</span>
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => {
              setForm(INITIAL_STATE);
              setErrors({});
              setSubmitted(false);
            }}
            className="inline-flex items-center gap-2 border border-border-strong px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Write another note</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="text-mono-label block text-fg-subtle"
          >
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your name"
            className="w-full border border-border bg-transparent px-4 py-3 text-sm text-fg placeholder:text-fg-subtle/70 transition-colors focus:border-accent focus:outline-none"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="font-mono text-[11px] text-accent"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="text-mono-label block text-fg-subtle"
          >
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="you@example.com"
            className="w-full border border-border bg-transparent px-4 py-3 text-sm text-fg placeholder:text-fg-subtle/70 transition-colors focus:border-accent focus:outline-none"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="font-mono text-[11px] text-accent"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-topic"
          className="text-mono-label block text-fg-subtle"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          name="topic"
          value={form.topic}
          onChange={(e) => setForm({ ...form, topic: e.target.value })}
          className="w-full border border-border bg-bg px-4 py-3 text-sm text-fg transition-colors focus:border-accent focus:outline-none"
        >
          {TOPICS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="text-mono-label block text-fg-subtle"
        >
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          placeholder="Tell me a bit about what you're building or exploring."
          className="w-full resize-y border border-border bg-transparent px-4 py-3 text-sm leading-relaxed text-fg placeholder:text-fg-subtle/70 transition-colors focus:border-accent focus:outline-none"
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="font-mono text-[11px] text-accent"
          >
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <p className="max-w-xs font-mono text-[10px] uppercase tracking-[0.1em] text-fg-subtle">
          Client-side draft only · Prepares an email directly to{" "}
          {SITE_META.name.split(" ")[0]}.
        </p>
        <button
          type="submit"
          className="group inline-flex items-center gap-2 border border-fg bg-fg px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-bg transition-colors hover:border-accent hover:bg-accent hover:text-[#f6f4ef]"
        >
          <span>Prepare message</span>
          <ArrowRight
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>
      </div>
    </form>
  );
}
