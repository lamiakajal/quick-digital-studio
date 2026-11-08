import { assertSameOrigin, errorResponse, json, readJson, withErrorHandling } from "../../../lib/http";
import { enforceWriteLimit } from "../../../lib/limiters";
import { getStore } from "../../../lib/store";
import { validateContact } from "../../../lib/validators";
import type { ContactMessage } from "../../../types";

export const dynamic = "force-dynamic";

const SUCCESS_MESSAGE = "Thank you! Your message has been sent. I will reply within 24 hours.";

/** POST /api/contact - store a message sent through the contact form. */
export const POST = withErrorHandling(async (request: Request) => {
  assertSameOrigin(request);
  enforceWriteLimit(request, "contact");

  const body = await readJson(request);
  const { valid, errors, data, spam } = validateContact(body);

  // Honeypot triggered: pretend everything worked so bots learn nothing
  if (spam) return json({ ok: true, message: SUCCESS_MESSAGE }, { status: 201 });

  if (!valid || !data) return errorResponse(422, "Please fix the highlighted fields.", errors);

  const store = await getStore();
  const message: Omit<ContactMessage, "id" | "createdAt"> = {
    ...data,
    status: "new",
    userAgent: request.headers.get("user-agent")?.slice(0, 200) ?? "",
  };
  const stored = await store.insert("messages", message);

  return json({ ok: true, id: stored.id, message: SUCCESS_MESSAGE }, { status: 201 });
});
