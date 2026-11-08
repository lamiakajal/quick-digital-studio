import { MAX_BODY_BYTES } from "./config";

/** Error that carries an HTTP status code, optional field errors and headers. */
export class HttpError extends Error {
  readonly status: number;
  readonly details?: Record<string, string>;
  headers?: Record<string, string>;

  constructor(status: number, message: string, details?: Record<string, string>) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.details = details;
  }
}

/** Build a JSON response with sensible security defaults. */
export function json(data: unknown, init: ResponseInit = {}): Response {
  const headers = new Headers(init.headers);
  if (!headers.has("Cache-Control")) headers.set("Cache-Control", "no-store");
  headers.set("X-Content-Type-Options", "nosniff");
  return Response.json(data, { ...init, headers });
}

/** Build a consistent JSON error response. */
export function errorResponse(
  status: number,
  message: string,
  details?: Record<string, string>,
  headers?: Record<string, string>
): Response {
  const body: { ok: false; error: string; details?: Record<string, string> } = { ok: false, error: message };
  if (details) body.details = details;
  return json(body, { status, headers });
}

