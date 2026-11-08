import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createFileStore } from "../src/lib/store/fileStore";
import { createMongoStore } from "../src/lib/store/mongoStore";
import type { Store } from "../src/lib/store/types";
import { createFakeDb } from "./helpers/fakeMongo";

interface Note {
  name: string;
  status?: string;
}

const tempDirs: string[] = [];
after(async () => {
  await Promise.all(tempDirs.map((dir) => rm(dir, { recursive: true, force: true })));
});

/** The same behaviour is required from every Store implementation. */
function runContract(label: string, makeStore: () => Promise<Store>): void {
  test(`${label}: insert adds id and createdAt`, async () => {
    const store = await makeStore();
    const doc = await store.insert<Note>("messages", { name: "A" });
    assert.ok(doc.id);
    assert.ok(doc.createdAt);
    assert.equal(await store.count("messages"), 1);
  });

  test(`${label}: list returns newest first, paginates and filters`, async () => {
    const store = await makeStore();
    await store.insert<Note>("messages", { name: "one", status: "new" });
    await new Promise((resolve) => setTimeout(resolve, 5));
    await store.insert<Note>("messages", { name: "two", status: "read" });
    await new Promise((resolve) => setTimeout(resolve, 5));
    await store.insert<Note>("messages", { name: "three", status: "new" });

    const page = await store.list<Note>("messages", { limit: 2, offset: 0 });
    assert.deepEqual(page.map((item) => item.name), ["three", "two"]);

    const unread = await store.list<Note>("messages", { filter: { status: "new" } });
    assert.deepEqual(unread.map((item) => item.name), ["three", "one"]);
    assert.equal(await store.count("messages", { status: "read" }), 1);
  });

  test(`${label}: concurrent inserts are not lost`, async () => {
    const store = await makeStore();
    await Promise.all(Array.from({ length: 20 }, (_, n) => store.insert<Note>("messages", { name: `n${n}` })));
    assert.equal(await store.count("messages"), 20);
  });

  test(`${label}: insertUnique prevents duplicates`, async () => {
    const store = await makeStore();
    const results = await Promise.all(
      Array.from({ length: 5 }, () => store.insertUnique("subscribers", { email: "a@b.co" }, { email: "a@b.co" }))
    );
    assert.equal(results.filter((result) => result.created).length, 1);
    assert.equal(await store.count("subscribers"), 1);
  });

  test(`${label}: findOne, update and remove`, async () => {
    const store = await makeStore();
    const doc = await store.insert<Note>("messages", { name: "target", status: "new" });

    assert.equal((await store.findOne<Note>("messages", { name: "target" }))?.id, doc.id);
    assert.equal(await store.findOne<Note>("messages", { name: "nobody" }), null);

    const updated = await store.update<Note>("messages", doc.id, { status: "read" });
    assert.equal(updated?.status, "read");
    assert.equal(await store.update<Note>("messages", "missing-id", { status: "read" }), null);

    assert.equal(await store.remove("messages", doc.id), true);
    assert.equal(await store.remove("messages", doc.id), false);
    assert.equal(await store.count("messages"), 0);
  });
}

runContract("file store", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "quick-store-"));
  tempDirs.push(dir);
  return createFileStore(() => dir);
});

runContract("mongodb store (fake db)", async () => {
  // One fake database per store, shared by every operation of that store
  const db = createFakeDb();
  return createMongoStore(async () => db);
});

test("file store rejects invalid collection names", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "quick-store-"));
  tempDirs.push(dir);
  const store = createFileStore(() => dir);
  // @ts-expect-error - deliberately passing a name that is not a CollectionName
  await assert.rejects(() => store.insert("../evil", {}), /Invalid collection name/);
});
