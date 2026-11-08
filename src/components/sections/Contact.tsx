"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { FaClock, FaEnvelope, FaGlobe, FaPaperPlane } from "react-icons/fa";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { siteConfig } from "../../lib/site";

const MESSAGE_MAX = 2000;

const budgets = [
  { value: "", label: "Budget (optional)" },
  { value: "not-sure", label: "Not sure yet" },
  { value: "under-500", label: "Under $500" },
  { value: "500-2000", label: "$500 - $2,000" },
  { value: "2000-5000", label: "$2,000 - $5,000" },
  { value: "5000-plus", label: "$5,000 +" },
];

interface FormState {
  name: string;
  email: string;
  subject: string;
  budget: string;
  message: string;
  website: string; // honeypot: hidden from people, bots tend to fill it
}

const initialForm: FormState = { name: "", email: "", subject: "", budget: "", message: "", website: "" };

type Status = "idle" | "sending" | "success" | "error";
type Errors = Partial<Record<keyof FormState, string>>;

interface ContactResponse {
  ok?: boolean;
  message?: string;
  error?: string;
  details?: Errors;
}

const fieldClass =
  "w-full rounded-2xl border border-ink/15 bg-surface px-5 py-3.5 text-sm text-ink placeholder:text-ink-soft/60 transition-all duration-300 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15 aria-[invalid=true]:border-coral";

const infoCards = [
  {
    id: "email",
    Icon: FaEnvelope,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    tone: "bg-blush text-coral",
  },
  {
    id: "web",
    Icon: FaGlobe,
    label: "Website",
    value: "lamiakajal.com",
    href: siteConfig.author.website,
    tone: "bg-brand-light text-brand",
  },
  {
    id: "time",
    Icon: FaClock,
    label: "Response time",
    value: "Within 24 hours",
    href: undefined,
    tone: "bg-mint text-emerald-600",
  },
];

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear the field error as soon as the visitor starts fixing it
    if (errors[name as keyof FormState]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    setErrors({});
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = (await response.json().catch(() => ({}))) as ContactResponse;

      if (response.ok) {
        setStatus("success");
        setFeedback(result.message ?? "Thank you! Your message has been sent.");
        setForm(initialForm);
        return;
      }

      setErrors(result.details ?? {});
      setFeedback(result.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setFeedback("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  };

  const describedBy = (field: keyof FormState) => (errors[field] ? `${field}-error` : undefined);
  const isSending = status === "sending";

  return (
    <section id="contact" className="relative overflow-hidden bg-surface py-20 sm:py-24">
      <div aria-hidden="true" className="animate-drift pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14">
          <SectionHeading
            eyebrow="Get in touch"
            title="Let's build something great"
            description="Share a few details about your project and I will get back to you with ideas, a timeline and a clear price."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Contact details */}
          <Reveal direction="left" className="space-y-4 lg:col-span-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-mint px-4 py-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Available for new projects
            </div>

            {infoCards.map(({ id, Icon, label, value, href, tone }, index) => {
              const content = (
                <>
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tone}`}>
                    <Icon aria-hidden="true" className="animate-bob h-5 w-5" style={{ animationDelay: `${index * 0.4}s` }} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-widest text-ink-soft">{label}</span>
                    <span className="block truncate text-base font-semibold text-ink">{value}</span>
                  </span>
                </>
              );
              const classes =
                "group flex items-center gap-4 rounded-2xl border border-ink/10 bg-card p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/10";
              return href ? (
                <a key={id} href={href} className={classes}>
                  {content}
                </a>
              ) : (
                <div key={id} className={classes}>
                  {content}
                </div>
              );
            })}
          </Reveal>

          {/* Form */}
          <Reveal direction="right" className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              aria-describedby="form-feedback"
              className="relative rounded-3xl border border-ink/10 bg-card p-6 shadow-2xl shadow-shade/10 sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name *"
                    autoComplete="name"
                    maxLength={100}
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={describedBy("name")}
                    className={fieldClass}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-xs text-coral">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email address *"
                    autoComplete="email"
                    maxLength={254}
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={describedBy("email")}
                    className={fieldClass}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-xs text-coral">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-subject" className="sr-only">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Subject *"
                    maxLength={150}
                    required
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={describedBy("subject")}
                    className={fieldClass}
                  />
                  {errors.subject && (
                    <p id="subject-error" className="mt-1 text-xs text-coral">
                      {errors.subject}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="contact-budget" className="sr-only">
                    Budget (optional)
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.budget)}
                    aria-describedby={describedBy("budget")}
                    className={`${fieldClass} cursor-pointer ${form.budget ? "" : "text-ink-soft/60"}`}
                  >
                    {budgets.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {errors.budget && (
                    <p id="budget-error" className="mt-1 text-xs text-coral">
                      {errors.budget}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project *"
                  rows={6}
                  minLength={10}
                  maxLength={MESSAGE_MAX}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={describedBy("message")}
                  className={`${fieldClass} resize-none`}
                />
                <div className="mt-1 flex items-start justify-between gap-2 text-xs">
                  <span id="message-error" className="text-coral">
                    {errors.message}
                  </span>
                  <span className="shrink-0 text-ink-soft">
                    {form.message.length}/{MESSAGE_MAX}
                  </span>
                </div>
              </div>

              {/* Honeypot field: invisible to people and screen readers */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  value={form.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="mt-4 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
                {/* Result message: a clear green box on success, a red box on error */}
                <p
                  id="form-feedback"
                  role="status"
                  aria-live="polite"
                  className={`text-sm font-semibold ${
                    feedback
                      ? status === "success"
                        ? "rounded-2xl border border-emerald-300 bg-mint px-4 py-3 text-emerald-700 dark:border-emerald-700 dark:text-emerald-300"
                        : "rounded-2xl border border-coral/40 bg-blush px-4 py-3 text-coral"
                      : ""
                  }`}
                >
                  {status === "success" && feedback ? `✓ ${feedback}` : feedback}
                </p>

                <button
                  type="submit"
                  disabled={isSending}
                  className="shimmer relative inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-brand px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  {isSending ? (
                    <span
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                    />
                  ) : (
                    <FaPaperPlane aria-hidden="true" className="animate-nudge h-3.5 w-3.5" />
                  )}
                  {isSending ? "Sending..." : "Send message"}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
