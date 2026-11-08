import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { CollectionName, Filter, ListOptions, Store, StoredDoc } from "./types";

/**
 * JSON-file data store, used when MongoDB is not configured.
 *
 * - One file per collection (e.g. messages.json)
 * - Writes are serialised per collection and are atomic (temp file + rename)
 */

type RawDoc = Record<string, unknown> & { id: string; createdAt: string };

const COLLECTION_NAME = /^[a-z][a-z0-9_-]{0,31}$/;

function matches(doc: Record<string, unknown>, filter: Filter): boolean {
  return Object.entries(filter).every(([key, value]) => doc[key] === value);
}

export function createFileStore(getDir: () => string): Store {
  /** promise chain per collection */
  const locks = new Map<string, Promise<unknown>>();

  function filePath(collection: string): string {
    if (!COLLECTION_NAME.test(collection)) {
      throw new Error(`Invalid collection name: ${collection}`);
    }
    return path.join(getDir(), `${collection}.json`);
  }

  /** Run `task` after every earlier task on the same collection finished. */
  function withLock<R>(collection: string, task: () => Promise<R>): Promise<R> {
    const previous = locks.get(collection) ?? Promise.resolve();
    const next = previous.then(task, task);
    // Store a promise that never rejects so one failure does not block the queue
    locks.set(
      collection,
      next.catch(() => undefined)
    );
    return next;
  }

  async function readAll(collection: string): Promise<RawDoc[]> {
    try {
      const raw = await fs.readFile(filePath(collection), "utf8");
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as RawDoc[]) : [];
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
      throw error;
    }
  }

  async function writeAll(collection: string, docs: RawDoc[]): Promise<void> {
    const target = filePath(collection);
    await fs.mkdir(path.dirname(target), { recursive: true });
    const temp = `${target}.${process.pid}.${randomUUID()}.tmp`;
    await fs.writeFile(temp, JSON.stringify(docs, null, 2), "utf8");
    await fs.rename(temp, target);
  }

  function newDoc<T extends object>(doc: T): StoredDoc<T> {
    return { id: randomUUID(), createdAt: new Date().toISOString(), ...doc };
  }

  return {
    kind: "file",

    insert<T extends object>(collection: CollectionName, doc: T): Promise<StoredDoc<T>> {
      return withLock(collection, async () => {
        const docs = await readAll(collection);
        const stored = newDoc(doc);
        docs.push(stored as unknown as RawDoc);
        await writeAll(collection, docs);
        return stored;
      });
    },

    list<T extends object>(collection: CollectionName, options: ListOptions = {}): Promise<StoredDoc<T>[]> {
      const { limit = 20, offset = 0, filter } = options;
      return withLock(collection, async () => {
        const docs = await readAll(collection);
        const selected = filter ? docs.filter((doc) => matches(doc, filter)) : docs;
        return selected.slice().reverse().slice(offset, offset + limit) as unknown as StoredDoc<T>[];
      });
    },

    count(collection: CollectionName, filter?: Filter): Promise<number> {
      return withLock(collection, async () => {
        const docs = await readAll(collection);
        return filter ? docs.filter((doc) => matches(doc, filter)).length : docs.length;
      });
    },

    findOne<T extends object>(collection: CollectionName, filter: Filter): Promise<StoredDoc<T> | null> {
      return withLock(collection, async () => {
        const docs = await readAll(collection);
        const found = docs.find((doc) => matches(doc, filter));
        return found ? (found as unknown as StoredDoc<T>) : null;
      });
    },

    insertUnique<T extends object>(
      collection: CollectionName,
      filter: Filter,
      doc: T
    ): Promise<{ doc: StoredDoc<T>; created: boolean }> {
      return withLock(collection, async () => {
        const docs = await readAll(collection);
        const existing = docs.find((item) => matches(item, filter));
        if (existing) return { doc: existing as unknown as StoredDoc<T>, created: false };
        const stored = newDoc(doc);
        docs.push(stored as unknown as RawDoc);
        await writeAll(collection, docs);
        return { doc: stored, created: true };
      });
    },

    update<T extends object>(collection: CollectionName, id: string, patch: Partial<T>): Promise<StoredDoc<T> | null> {
      return withLock(collection, async () => {
        const docs = await readAll(collection);
        const index = docs.findIndex((item) => item.id === id);
        if (index === -1) return null;
        const updated = { ...docs[index], ...patch } as RawDoc;
        docs[index] = updated;
        await writeAll(collection, docs);
        return updated as unknown as StoredDoc<T>;
      });
    },

    remove(collection: CollectionName, id: string): Promise<boolean> {
      return withLock(collection, async () => {
        const docs = await readAll(collection);
        const remaining = docs.filter((item) => item.id !== id);
        if (remaining.length === docs.length) return false;
        await writeAll(collection, remaining);
        return true;
      });
    },
  };
}
