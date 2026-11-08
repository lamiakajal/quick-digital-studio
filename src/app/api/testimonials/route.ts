import { json } from "../../../lib/http";
import { testimonials } from "../../../data/testimonials";

/** GET /api/testimonials - public client reviews (cached for 5 minutes). */
export async function GET(): Promise<Response> {
  return json(
    { ok: true, testimonials },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }
  );
}
