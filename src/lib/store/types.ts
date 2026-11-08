/** Names of the collections used by the app. */
export type CollectionName = "messages" | "subscribers";

/** A stored document: your fields plus a generated id and creation time. */
export type StoredDoc<T> = T & { id: string; createdAt: string };

/** Simple equality filter, e.g. { email: "a@b.co" }. */
export type Filter = Record<string, string | number | boolean>;

export interface ListOptions {
  limit?: number;
  offset?: number;
  filter?: Filter;
}

/**
 * Storage adapter used by every API route.
 * Two implementations exist: a JSON-file store (development) and MongoDB (production).
 */
export interface Store {
  readonly kind: "file" | "mongodb";
  /** Insert a document; adds `id` and `createdAt`. */
  insert<T extends object>(collection: CollectionName, doc: T): Promise<StoredDoc<T>>;
  /** List documents, newest first. */
  list<T extends object>(collection: CollectionName, options?: ListOptions): Promise<StoredDoc<T>[]>;
  count(collection: CollectionName, filter?: Filter): Promise<number>;
  findOne<T extends object>(collection: CollectionName, filter: Filter): Promise<StoredDoc<T> | null>;
  /** Insert only when nothing matches `filter` (atomic). */
  insertUnique<T extends object>(
    collection: CollectionName,
    filter: Filter,
    doc: T
  ): Promise<{ doc: StoredDoc<T>; created: boolean }>;
  /** Merge `patch` into the document with this id. Returns null when it does not exist. */
  update<T extends object>(collection: CollectionName, id: string, patch: Partial<T>): Promise<StoredDoc<T> | null>;
  /** Delete the document with this id. Returns false when it does not exist. */
  remove(collection: CollectionName, id: string): Promise<boolean>;
}
