/** Shared types used by the UI, the API routes and the data store. */

/** Allowed values of the "budget" select in the contact form. */
export const BUDGET_OPTIONS = ["not-sure", "under-500", "500-2000", "2000-5000", "5000-plus"] as const;
export type Budget = (typeof BUDGET_OPTIONS)[number];

export type MessageStatus = "new" | "read" | "archived";
export const MESSAGE_STATUSES: readonly MessageStatus[] = ["new", "read", "archived"];

/** What a visitor sends through the contact form. */
export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  budget?: Budget;
}

/** A stored contact message. */
export interface ContactMessage extends ContactInput {
  id: string;
  createdAt: string;
  status: MessageStatus;
  userAgent: string;
}

/** A newsletter subscriber. */
export interface Subscriber {
  id: string;
  email: string;
  createdAt: string;
}

export type ProjectCategory = "web" | "app" | "brand";
export type Accent = "blue" | "coral" | "mint" | "amber" | "violet";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  tags: string[];
  accent: Accent;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  accent: Accent;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export type StepIcon = "compass" | "palette" | "code" | "rocket";

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  icon: StepIcon;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  image: string;
  tone: "blush" | "mint" | "peach";
}

export interface NavLink {
  label: string;
  href: string;
  /** Section id on the home page (used for active highlighting). */
  id: string;
}

/** Standard JSON envelope of the API. */
export interface ApiError {
  ok: false;
  error: string;
  details?: Record<string, string>;
}
