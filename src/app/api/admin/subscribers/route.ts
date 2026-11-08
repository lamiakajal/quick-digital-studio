import { requireAdmin } from "../../../../lib/auth";
import { json, withErrorHandling } from "../../../../lib/http";
import { getStore } from "../../../../lib/store";
import { parsePagination } from "../../../../lib/validators";
import type { Subscriber } from "../../../../types";

export const dynamic = "force-dynamic";

/** GET /api/admin/subscribers?limit=20&offset=0 - newsletter subscribers, newest first. */
export const GET = withErrorHandling(async (request: Request) => {
  requireAdmin(request);
  const { limit, offset } = parsePagination(new URL(request.url).searchParams);
  const store = await getStore();
  const [items, total] = await Promise.all([
    store.list<Subscriber>("subscribers", { limit, offset }),
    store.count("subscribers"),
  ]);
  return json({ ok: true, total, limit, offset, items });
});
