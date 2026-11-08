import { json } from "../../../lib/http";
import { getStore } from "../../../lib/store";

export const dynamic = "force-dynamic";

/** GET /api/health - liveness probe for uptime monitors and deploy checks. */
export async function GET(): Promise<Response> {
  const store = await getStore();
  return json({
    ok: true,
    status: "healthy",
    storage: store.kind,
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
}
