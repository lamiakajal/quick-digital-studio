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
