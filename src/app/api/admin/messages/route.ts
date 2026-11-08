import { requireAdmin } from "../../../../lib/auth";
import { json, withErrorHandling } from "../../../../lib/http";
import { getStore, type Filter } from "../../../../lib/store";
import { parsePagination } from "../../../../lib/validators";
import { MESSAGE_STATUSES, type ContactMessage } from "../../../../types";

export const dynamic = "force-dynamic";

/** GET /api/admin/messages?status=new&limit=20&offset=0 - contact messages, newest first. */
export const GET = withErrorHandling(async (request: Request) => {
  requireAdmin(request);
  const params = new URL(request.url).searchParams;
  const { limit, offset } = parsePagination(params);

  // Optional ?status= filter (ignored when it is not a known status)
  const status = params.get("status");
  const filter: Filter = {};
  if (status && MESSAGE_STATUSES.some((item) => item === status)) filter.status = status;

  const store = await getStore();
  const [items, total] = await Promise.all([
    store.list<ContactMessage>("messages", { limit, offset, filter }),
    store.count("messages", filter),
  ]);
  return json({ ok: true, total, limit, offset, items });
});
