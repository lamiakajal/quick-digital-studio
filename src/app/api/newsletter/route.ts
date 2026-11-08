import { assertSameOrigin, errorResponse, json, readJson, withErrorHandling } from "../../../lib/http";
import { enforceWriteLimit } from "../../../lib/limiters";
import { getStore } from "../../../lib/store";
import { validateSubscribe } from "../../../lib/validators";
import type { Subscriber } from "../../../types";

export const dynamic = "force-dynamic";

/** POST /api/newsletter - subscribe an email address (idempotent). */
export const POST = withErrorHandling(async (request: Request) => {
  assertSameOrigin(request);
  enforceWriteLimit(request, "newsletter");

  const body = await readJson(request);
  const { valid, errors, data, spam } = validateSubscribe(body);

  if (spam) return json({ ok: true, message: "You are subscribed. Thank you!" }, { status: 201 });
  if (!valid || !data) return errorResponse(422, "Please enter a valid email address.", errors);

  const store = await getStore();
  const subscriber: Pick<Subscriber, "email"> = { email: data.email };
  const { created } = await store.insertUnique("subscribers", { email: data.email }, subscriber);

  return json(
    {
      ok: true,
      alreadySubscribed: !created,
      message: created ? "You are subscribed. Thank you!" : "You are already subscribed.",
    },
    { status: created ? 201 : 200 }
  );
});
