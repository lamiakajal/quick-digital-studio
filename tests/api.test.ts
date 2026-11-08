import { test, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { POST as contactPost } from "../src/app/api/contact/route";
import { POST as newsletterPost } from "../src/app/api/newsletter/route";
import { GET as messagesGet } from "../src/app/api/admin/messages/route";
import { DELETE as messageDelete, PATCH as messagePatch } from "../src/app/api/admin/messages/[id]/route";
import { GET as statsGet } from "../src/app/api/admin/stats/route";
import { GET as subscribersGet } from "../src/app/api/admin/subscribers/route";
import { GET as healthGet } from "../src/app/api/health/route";
import { GET as projectsGet } from "../src/app/api/projects/route";
import { GET as testimonialsGet } from "../src/app/api/testimonials/route";
import { GET as faqsGet } from "../src/app/api/faqs/route";
import { resetWriteLimiter } from "../src/lib/limiters";

let dir = "";
const good = { name: "Lamia", email: "l@example.com", subject: "Hi", message: "A perfectly fine message body." };

interface Body {
  ok: boolean;
  [key: string]: unknown;
}

function post(url: string, body: unknown, headers: Record<string, string> = {}): Request {
  return new Request(`http://localhost${url}`, {
    method: "POST",
    headers: { "content-type": "application/json", host: "localhost", "x-forwarded-for": "1.2.3.4", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

function admin(url: string, init: RequestInit = {}, key = "secret"): Request {
  return new Request(`http://localhost${url}`, {
    ...init,
    headers: { "x-api-key": key, "content-type": "application/json", ...(init.headers as Record<string, string>) },
  });
}

const read = async (response: Response): Promise<Body> => (await response.json()) as Body;
const idParams = (id: string) => ({ params: Promise.resolve({ id }) });

before(async () => {
  dir = await mkdtemp(path.join(tmpdir(), "quick-api-"));
  process.env.DATA_DIR = dir;
  process.env.ADMIN_API_KEY = "secret";
  delete process.env.MONGODB_URI;
});
after(async () => {
  delete process.env.DATA_DIR;
  delete process.env.ADMIN_API_KEY;
  delete process.env.RATE_LIMIT_MAX;
  await rm(dir, { recursive: true, force: true });
});
beforeEach(() => resetWriteLimiter());

test("health and public content endpoints return data", async () => {
  const health = await read(await healthGet());
  assert.equal(health.status, "healthy");
  assert.equal(health.storage, "file");

  assert.equal((await read(await projectsGet(new Request("http://localhost/api/projects")))).total, 6);
  const web = await read(await projectsGet(new Request("http://localhost/api/projects?category=web")));
  assert.equal(web.total, 2);
  assert.ok(Array.isArray((await read(await testimonialsGet())).testimonials));
  assert.ok(Array.isArray((await read(await faqsGet())).faqs));
});

test("contact: stores a valid message with status new", async () => {
  const response = await contactPost(post("/api/contact", { ...good, budget: "2000-5000" }), undefined);
  assert.equal(response.status, 201);
  assert.ok((await read(response)).id);

  const listed = await read(await messagesGet(admin("/api/admin/messages?status=new"), undefined));
  const items = listed.items as { budget?: string; status: string }[];
  assert.ok(items.some((item) => item.budget === "2000-5000" && item.status === "new"));
});

test("contact: rejects invalid input with field errors", async () => {
  const response = await contactPost(post("/api/contact", { ...good, email: "nope" }), undefined);
  assert.equal(response.status, 422);
  const body = await read(response);
  assert.ok((body.details as Record<string, string>).email);
});

test("contact: rejects bad JSON, wrong content type and cross-origin posts", async () => {
  assert.equal((await contactPost(post("/api/contact", "{oops"), undefined)).status, 400);
  assert.equal((await contactPost(post("/api/contact", good, { "content-type": "text/plain" }), undefined)).status, 415);
  assert.equal((await contactPost(post("/api/contact", good, { origin: "https://evil.example" }), undefined)).status, 403);
});

test("contact: honeypot pretends success without storing", async () => {
  const before = (await read(await statsGet(admin("/api/admin/stats"), undefined))).stats as { messages: number };
  const response = await contactPost(post("/api/contact", { ...good, website: "spam" }), undefined);
  assert.equal(response.status, 201);
  const after = (await read(await statsGet(admin("/api/admin/stats"), undefined))).stats as { messages: number };
  assert.equal(after.messages, before.messages);
});

test("contact: rate limits repeated requests", async () => {
  process.env.RATE_LIMIT_MAX = "2";
  resetWriteLimiter();
  await contactPost(post("/api/contact", good), undefined);
  await contactPost(post("/api/contact", good), undefined);
  const response = await contactPost(post("/api/contact", good), undefined);
  assert.equal(response.status, 429);
  assert.ok(response.headers.get("retry-after"));
  delete process.env.RATE_LIMIT_MAX;
});

test("newsletter: subscribes once and reports duplicates", async () => {
  const first = await newsletterPost(post("/api/newsletter", { email: "n@example.com" }), undefined);
  assert.equal(first.status, 201);
  const second = await newsletterPost(post("/api/newsletter", { email: "N@example.com" }), undefined);
  assert.equal(second.status, 200);
  assert.equal((await read(second)).alreadySubscribed, true);

  const subscribers = await read(await subscribersGet(admin("/api/admin/subscribers"), undefined));
  assert.equal(subscribers.total, 1);
});

test("admin: requires the API key", async () => {
  assert.equal((await messagesGet(admin("/api/admin/messages", {}, "wrong"), undefined)).status, 401);
  const ok = await messagesGet(admin("/api/admin/messages"), undefined);
  assert.equal(ok.status, 200);
  assert.ok(((await read(ok)).total as number) >= 1);
});

test("admin: can mark a message as read and delete it", async () => {
  const stored = await read(await contactPost(post("/api/contact", { ...good, subject: "To update" }), undefined));
  const id = String(stored.id);

  const patched = await messagePatch(
    admin(`/api/admin/messages/${id}`, { method: "PATCH", body: JSON.stringify({ status: "read" }) }),
    idParams(id)
  );
  assert.equal(patched.status, 200);
  assert.equal(((await read(patched)).message as { status: string }).status, "read");

  const invalid = await messagePatch(
    admin(`/api/admin/messages/${id}`, { method: "PATCH", body: JSON.stringify({ status: "nope" }) }),
    idParams(id)
  );
  assert.equal(invalid.status, 422);

  assert.equal((await messageDelete(admin(`/api/admin/messages/${id}`, { method: "DELETE" }), idParams(id))).status, 200);
  assert.equal((await messageDelete(admin(`/api/admin/messages/${id}`, { method: "DELETE" }), idParams(id))).status, 404);
});

test("admin: is disabled when no key is configured", async () => {
  delete process.env.ADMIN_API_KEY;
  assert.equal((await messagesGet(admin("/api/admin/messages"), undefined)).status, 503);
  process.env.ADMIN_API_KEY = "secret";
});
