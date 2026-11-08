import { requireAdmin } from "../../../../lib/auth";
import { json, withErrorHandling } from "../../../../lib/http";
import { getStore } from "../../../../lib/store";

export const dynamic = "force-dynamic";

/** GET /api/admin/stats - quick totals for a dashboard. */
export const GET = withErrorHandling(async (request: Request) => {
  requireAdmin(request);
  const store = await getStore();
  const [messages, unread, subscribers] = await Promise.all([
    store.count("messages"),
    store.count("messages", { status: "new" }),
    store.count("subscribers"),
  ]);
  return json({ ok: true, storage: store.kind, stats: { messages, unread, subscribers } });
});
