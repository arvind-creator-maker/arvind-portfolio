"use client";

import { useState, FormEvent, useId } from "react";

export function NewsletterSignupForm({
  helperText = "Join the list. One email per week. No spam.",
  buttonLabel = "Subscribe",
  placeholder = "your@email.com",
}: {
  helperText?: string;
  buttonLabel?: string;
  placeholder?: string;
}) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label htmlFor={`newsletter-email-${id}`} className="sr-only">
          Email address
        </label>
        <input
          id={`newsletter-email-${id}`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          required
          disabled={submitted}
          className="w-full rounded border-2 border-black bg-white px-4 py-3 text-base text-black placeholder:text-black/50 focus:border-accent focus:outline-none focus:ring-0 disabled:opacity-60"
          aria-describedby={`newsletter-helper-${id}`}
        />
        <p id={`newsletter-helper-${id}`} className="mt-2 text-sm text-black/70">
          {helperText}
        </p>
      </div>
      <button
        type="submit"
        className="shrink-0 rounded border-2 border-accent bg-accent px-6 py-3 font-heading text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-black hover:border-black disabled:opacity-60"
      >
        {submitted ? "Subscribed" : buttonLabel}
      </button>
    </form>
  );
}
