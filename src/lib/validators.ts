import { BUDGET_OPTIONS, MESSAGE_STATUSES, type Budget, type ContactInput, type MessageStatus } from "../types";

/**
 * Input validation and sanitising for public form endpoints.
 * Every validator returns { valid, errors, data, spam } and never throws.
 */

export interface ValidationResult<T> {
  valid: boolean;
  errors: Record<string, string>;
  data: T | null;
  /** True when the hidden honeypot field was filled in (a bot). */
  spam: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  message: 2000,
  messageMin: 10,
} as const;

// Strip control characters (except tab/newline) that have no business in form input
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/** Trim a value and remove control characters. Non-strings become "". */
export function cleanText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_CHARS, "").trim();
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function isValidEmail(email: string): boolean {
  return email.length <= LIMITS.email && EMAIL_PATTERN.test(email);
}

function isBudget(value: string): value is Budget {
  return (BUDGET_OPTIONS as readonly string[]).includes(value);
}

/**
 * Validate the contact form payload.
 * `website` is a honeypot field: real users never see or fill it.
 */
export function validateContact(input: unknown): ValidationResult<ContactInput> {
  if (!isRecord(input)) {
    return { valid: false, errors: { body: "Invalid request body" }, data: null, spam: false };
  }

  const name = cleanText(input.name);
  const email = cleanText(input.email).toLowerCase();
  const subject = cleanText(input.subject);
  const message = cleanText(input.message);
  const budgetRaw = cleanText(input.budget);
  const errors: Record<string, string> = {};

  if (!name) errors.name = "Name is required";
  else if (name.length > LIMITS.name) errors.name = `Name must be at most ${LIMITS.name} characters`;

  if (!email) errors.email = "Email is required";
  else if (!isValidEmail(email)) errors.email = "Please enter a valid email address";

  if (!subject) errors.subject = "Subject is required";
  else if (subject.length > LIMITS.subject) errors.subject = `Subject must be at most ${LIMITS.subject} characters`;

  if (!message) errors.message = "Message is required";
  else if (message.length < LIMITS.messageMin) errors.message = `Message must be at least ${LIMITS.messageMin} characters`;
  else if (message.length > LIMITS.message) errors.message = `Message must be at most ${LIMITS.message} characters`;

  // The budget is optional, but if present it has to be a known option
  let budget: Budget | undefined;
  if (budgetRaw) {
    if (isBudget(budgetRaw)) budget = budgetRaw;
    else errors.budget = "Unknown budget option";
  }

  const spam = cleanText(input.website) !== "";
  const valid = Object.keys(errors).length === 0;
  const data: ContactInput = { name, email, subject, message };
  if (budget) data.budget = budget;

  return { valid, errors, data: valid ? data : null, spam };
}

/** Validate the newsletter subscription payload. */
export function validateSubscribe(input: unknown): ValidationResult<{ email: string }> {
  if (!isRecord(input)) {
    return { valid: false, errors: { body: "Invalid request body" }, data: null, spam: false };
  }
  const email = cleanText(input.email).toLowerCase();
  const errors: Record<string, string> = {};

  if (!email) errors.email = "Email is required";
  else if (!isValidEmail(email)) errors.email = "Please enter a valid email address";

  const spam = cleanText(input.website) !== "";
  const valid = Object.keys(errors).length === 0;
  return { valid, errors, data: valid ? { email } : null, spam };
}

/** Validate the body of PATCH /api/admin/messages/:id. */
export function validateStatusUpdate(input: unknown): ValidationResult<{ status: MessageStatus }> {
  if (!isRecord(input)) {
    return { valid: false, errors: { body: "Invalid request body" }, data: null, spam: false };
  }
  const status = cleanText(input.status);
  const match = MESSAGE_STATUSES.find((item) => item === status);
  if (!match) {
    return { valid: false, errors: { status: "Status must be new, read or archived" }, data: null, spam: false };
  }
  return { valid: true, errors: {}, data: { status: match }, spam: false };
}

export interface Pagination {
  limit: number;
  offset: number;
}

/** Parse ?limit=&offset= query values into safe integers. */
export function parsePagination(
  searchParams: URLSearchParams,
  options: { defaultLimit?: number; maxLimit?: number } = {}
): Pagination {
  const { defaultLimit = 20, maxLimit = 100 } = options;
  const limit = Number.parseInt(searchParams.get("limit") ?? "", 10);
  const offset = Number.parseInt(searchParams.get("offset") ?? "", 10);
  return {
    limit: Number.isFinite(limit) && limit > 0 ? Math.min(limit, maxLimit) : defaultLimit,
    offset: Number.isFinite(offset) && offset > 0 ? offset : 0,
  };
}
