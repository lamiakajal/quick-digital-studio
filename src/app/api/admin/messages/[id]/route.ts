import { requireAdmin } from "../../../../../lib/auth";
import { HttpError, errorResponse, json, readJson, withErrorHandling } from "../../../../../lib/http";
import { getStore } from "../../../../../lib/store";
import { validateStatusUpdate } from "../../../../../lib/validators";
import type { ContactMessage } from "../../../../../types";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/** PATCH /api/admin/messages/:id  body: { "status": "new" | "read" | "archived" } */
export const PATCH = withErrorHandling<RouteContext>(async (request, context) => {
  requireAdmin(request);
  const { id } = await context.params;

  const { valid, errors, data } = validateStatusUpdate(await readJson(request));
  if (!valid || !data) return errorResponse(422, "Invalid status.", errors);

  const store = await getStore();
  const updated = await store.update<ContactMessage>("messages", id, { status: data.status });
  if (!updated) throw new HttpError(404, "Message not found");
  return json({ ok: true, message: updated });
});

/** DELETE /api/admin/messages/:id - permanently delete a message. */
export const DELETE = withErrorHandling<RouteContext>(async (request, context) => {
  requireAdmin(request);
  const { id } = await context.params;

  const store = await getStore();
  const removed = await store.remove("messages", id);
  if (!removed) throw new HttpError(404, "Message not found");
  return json({ ok: true });
});
