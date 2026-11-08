import { randomUUID } from "node:crypto";
import type { Db, Document } from "mongodb";
import type { CollectionName, Filter, ListOptions, Store, StoredDoc } from "./types";

/** Hide MongoDB's internal _id: the API only works with our own `id` field. */
const WITHOUT_ID = { projection: { _id: 0 } };

/**
 * MongoDB implementation of the Store interface.
 * `getDb` is injected so the store can be tested without a real database.
 */
export function createMongoStore(getDb: () => Promise<Db>): Store {
  const indexed = new Set<string>();

  /** Create the indexes we rely on (once per collection and process). */
  async function collectionOf(name: CollectionName) {
    const db = await getDb();
    const collection = db.collection(name);
    if (!indexed.has(name)) {
      indexed.add(name);
      try {
        await collection.createIndex({ id: 1 }, { unique: true });
        await collection.createIndex({ createdAt: -1 });
        if (name === "subscribers") await collection.createIndex({ email: 1 }, { unique: true });
      } catch (error) {
        // Indexes are an optimisation and a safety net; never break a request over them
        console.warn(`[mongo] could not create indexes for ${name}:`, error);
      }
    }
    return collection;
  }

  function newDoc<T extends object>(doc: T): StoredDoc<T> {
    return { id: randomUUID(), createdAt: new Date().toISOString(), ...doc };
  }

  return {
    kind: "mongodb",

    async insert<T extends object>(collection: CollectionName, doc: T): Promise<StoredDoc<T>> {
      const stored = newDoc(doc);
      // insertOne adds _id to the object it receives, so hand it a copy
      await (await collectionOf(collection)).insertOne({ ...stored });
      return stored;
    },

    async list<T extends object>(collection: CollectionName, options: ListOptions = {}): Promise<StoredDoc<T>[]> {
      const { limit = 20, offset = 0, filter = {} } = options;
      const docs = await (await collectionOf(collection))
        .find(filter, WITHOUT_ID)
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .toArray();
      return docs as unknown as StoredDoc<T>[];
    },

    async count(collection: CollectionName, filter: Filter = {}): Promise<number> {
      return (await collectionOf(collection)).countDocuments(filter);
    },

    async findOne<T extends object>(collection: CollectionName, filter: Filter): Promise<StoredDoc<T> | null> {
      const doc = await (await collectionOf(collection)).findOne(filter, WITHOUT_ID);
      return doc ? (doc as unknown as StoredDoc<T>) : null;
    },

    async insertUnique<T extends object>(
      collection: CollectionName,
      filter: Filter,
      doc: T
    ): Promise<{ doc: StoredDoc<T>; created: boolean }> {
      const stored = newDoc(doc);
      // The fields of the filter are written by the upsert itself, so leave them out of $setOnInsert
      const onInsert: Document = { ...stored };
      for (const key of Object.keys(filter)) delete onInsert[key];

      const target = await collectionOf(collection);
      const result = await target.updateOne(filter, { $setOnInsert: onInsert }, { upsert: true });
      if (result.upsertedCount === 1) return { doc: stored, created: true };

      const existing = await target.findOne(filter, WITHOUT_ID);
      return { doc: existing as unknown as StoredDoc<T>, created: false };
    },

    async update<T extends object>(
      collection: CollectionName,
      id: string,
      patch: Partial<T>
    ): Promise<StoredDoc<T> | null> {
      const target = await collectionOf(collection);
      const result = await target.updateOne({ id }, { $set: patch as Document });
      if (result.matchedCount === 0) return null;
      const doc = await target.findOne({ id }, WITHOUT_ID);
      return doc ? (doc as unknown as StoredDoc<T>) : null;
    },

    async remove(collection: CollectionName, id: string): Promise<boolean> {
      const result = await (await collectionOf(collection)).deleteOne({ id });
      return result.deletedCount === 1;
    },
  };
}
