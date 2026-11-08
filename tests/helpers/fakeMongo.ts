import type { Db } from "mongodb";

/**
 * A tiny in-memory stand-in for the parts of a MongoDB `Db` that the app uses.
 * It lets us test the MongoDB store without a real database.
 */
type Doc = Record<string, unknown>;

const matches = (doc: Doc, filter: Doc): boolean => Object.entries(filter).every(([key, value]) => doc[key] === value);

function stripId(doc: Doc | undefined, options?: { projection?: Doc }): Doc | null {
  if (!doc) return null;
  const copy = { ...doc };
  if (options?.projection?._id === 0) delete copy._id;
  return copy;
}

class FakeCursor {
  constructor(private docs: Doc[]) {}
  sort(spec: Record<string, 1 | -1>): this {
    const [key, direction] = Object.entries(spec)[0];
    this.docs.sort((a, b) => (String(a[key]) < String(b[key]) ? -direction : String(a[key]) > String(b[key]) ? direction : 0));
    return this;
  }
  skip(count: number): this {
    this.docs = this.docs.slice(count);
    return this;
  }
  limit(count: number): this {
    this.docs = this.docs.slice(0, count);
    return this;
  }
  async toArray(): Promise<Doc[]> {
    return this.docs;
  }
}

class FakeCollection {
  readonly indexes: string[] = [];
  constructor(private docs: Doc[]) {}

  async insertOne(doc: Doc): Promise<void> {
    doc._id = `oid-${this.docs.length + 1}`;
    this.docs.push(doc);
  }
  find(filter: Doc, options?: { projection?: Doc }): FakeCursor {
    return new FakeCursor(this.docs.filter((doc) => matches(doc, filter)).map((doc) => stripId(doc, options) as Doc));
  }
  async countDocuments(filter: Doc = {}): Promise<number> {
    return this.docs.filter((doc) => matches(doc, filter)).length;
  }
  async findOne(filter: Doc, options?: { projection?: Doc }): Promise<Doc | null> {
    return stripId(
      this.docs.find((doc) => matches(doc, filter)),
      options
    );
  }
  async updateOne(
    filter: Doc,
    update: { $set?: Doc; $setOnInsert?: Doc },
    options?: { upsert?: boolean }
  ): Promise<{ upsertedCount: number; matchedCount: number }> {
    const hit = this.docs.find((doc) => matches(doc, filter));
    if (hit) {
      Object.assign(hit, update.$set ?? {});
      return { upsertedCount: 0, matchedCount: 1 };
    }
    if (!options?.upsert) return { upsertedCount: 0, matchedCount: 0 };
    this.docs.push({ _id: `oid-${this.docs.length + 1}`, ...filter, ...(update.$setOnInsert ?? {}) });
    return { upsertedCount: 1, matchedCount: 0 };
  }
  async deleteOne(filter: Doc): Promise<{ deletedCount: number }> {
    const index = this.docs.findIndex((doc) => matches(doc, filter));
    if (index === -1) return { deletedCount: 0 };
    this.docs.splice(index, 1);
    return { deletedCount: 1 };
  }
  async createIndex(spec: Record<string, number>): Promise<string> {
    const name = Object.keys(spec).join("_");
    this.indexes.push(name);
    return name;
  }
}

/** Create a fake database. Every call to `collection(name)` returns the same data. */
export function createFakeDb(): Db {
  const data = new Map<string, Doc[]>();
  const collections = new Map<string, FakeCollection>();
  return {
    collection(name: string) {
      if (!collections.has(name)) {
        const docs: Doc[] = [];
        data.set(name, docs);
        collections.set(name, new FakeCollection(docs));
      }
      return collections.get(name);
    },
  } as unknown as Db;
}
