import { json } from "../../../lib/http";
import { projects } from "../../../data/projects";

/** GET /api/projects?category=web|app|brand - public case studies (cached for 5 minutes). */
export async function GET(request: Request): Promise<Response> {
  const category = new URL(request.url).searchParams.get("category");
  const items = category ? projects.filter((project) => project.category === category) : projects;
  return json(
    { ok: true, total: items.length, projects: items },
    { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }
  );
}
