import { json } from "../../../lib/http";
import { faqs } from "../../../data/faqs";

/** GET /api/faqs - public frequently asked questions (cached for 5 minutes). */
export async function GET(): Promise<Response> {
  return json(
    { ok: true, faqs },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }
  );
}
