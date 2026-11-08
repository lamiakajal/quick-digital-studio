"use client";

import { useState, type FormEvent } from "react";
import { FaPaperPlane } from "react-icons/fa";

type Status = "idle" | "sending" | "success" | "error";

interface NewsletterResponse {
  ok?: boolean;
  message?: string;
  error?: string;
  details?: Record<string, string>;
}

/** Email signup form that posts to /api/newsletter. Made for dark backgrounds. */
export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const result = (await response.json().catch(() => ({}))) as NewsletterResponse;

      if (response.ok) {
        setStatus("success");
        setMessage(result.message ?? "You are subscribed. Thank you!");
        setEmail("");
        return;
      }
      setStatus("error");
      setMessage(result.details?.email ?? result.error ?? "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-md">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          autoComplete="email"
          required
          className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/50 transition-all focus:border-brand focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-brand/50"
        />

        {/* Honeypot field: invisible to people and screen readers */}
        <input
          type="text"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />

        <button
          type="submit"
          disabled={status === "sending"}
          className="shimmer relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-brand-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "sending" ? "Sending..." : "Subscribe"}
          <FaPaperPlane aria-hidden="true" className="animate-nudge h-3 w-3" />
        </button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={`mt-3 min-h-5 text-sm ${status === "success" ? "text-emerald-300" : "text-red-300"}`}
      >
        {message}
      </p>
    </form>
  );
}
