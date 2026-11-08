import { test } from "node:test";
import assert from "node:assert/strict";
import {
  cleanText,
  isValidEmail,
  parsePagination,
  validateContact,
  validateStatusUpdate,
  validateSubscribe,
} from "../src/lib/validators";

const valid = { name: "Lamia", email: "Lamia@Example.com", subject: "Hello", message: "This is a long enough message." };

test("cleanText trims and strips control characters", () => {
  assert.equal(cleanText("  hi\u0000 there  "), "hi there");
  assert.equal(cleanText(42), "");
});

test("isValidEmail accepts and rejects expected values", () => {
  assert.equal(isValidEmail("a@b.co"), true);
  assert.equal(isValidEmail("not-an-email"), false);
  assert.equal(isValidEmail("a@b"), false);
});

test("validateContact accepts a good payload and lowercases the email", () => {
  const result = validateContact(valid);
  assert.equal(result.valid, true);
  assert.equal(result.data?.email, "lamia@example.com");
});

test("validateContact reports every missing field", () => {
  const result = validateContact({});
  assert.equal(result.valid, false);
  assert.equal(result.data, null);
  assert.deepEqual(Object.keys(result.errors).sort(), ["email", "message", "name", "subject"]);
});

test("validateContact rejects too-short and too-long messages", () => {
  assert.ok(validateContact({ ...valid, message: "short" }).errors.message);
  assert.ok(validateContact({ ...valid, message: "x".repeat(2001) }).errors.message);
});

test("validateContact checks the optional budget against known options", () => {
  assert.equal(validateContact({ ...valid, budget: "500-2000" }).data?.budget, "500-2000");
  assert.ok(validateContact({ ...valid, budget: "a-million" }).errors.budget);
  assert.equal(validateContact(valid).data?.budget, undefined);
});

test("validateContact flags honeypot submissions as spam", () => {
  assert.equal(validateContact({ ...valid, website: "http://spam" }).spam, true);
});

test("validateContact rejects non-object bodies", () => {
  assert.equal(validateContact(null).valid, false);
  assert.equal(validateContact([]).valid, false);
});

test("validateSubscribe validates the email", () => {
  assert.equal(validateSubscribe({ email: "x@y.com" }).valid, true);
  assert.equal(validateSubscribe({ email: "bad" }).valid, false);
});

test("validateStatusUpdate only accepts known statuses", () => {
  assert.equal(validateStatusUpdate({ status: "read" }).data?.status, "read");
  assert.equal(validateStatusUpdate({ status: "deleted" }).valid, false);
});

test("parsePagination clamps and defaults values", () => {
  assert.deepEqual(parsePagination(new URLSearchParams("limit=9999&offset=-4")), { limit: 100, offset: 0 });
  assert.deepEqual(parsePagination(new URLSearchParams("")), { limit: 20, offset: 0 });
});
