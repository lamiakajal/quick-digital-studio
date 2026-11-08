import { getDataDir, getMongoUri } from "../config";
import { createFileStore } from "./fileStore";
import type { Store } from "./types";

export type { CollectionName, Filter, ListOptions, Store, StoredDoc } from "./types";

const globalForStore = globalThis as typeof globalThis & { _quickStore?: Promise<Store> };

async function createStore(): Promise<Store> {
  if (getMongoUri()) {
    // Imported lazily so the MongoDB driver is only loaded when it is configured
    const [{ createMongoStore }, { getMongoDb }] = await Promise.all([import("./mongoStore"), import("./mongoClient")]);
    return createMongoStore(getMongoDb);
  }
  return createFileStore(getDataDir);
}

/**
 * Returns the active store: MongoDB when MONGODB_URI is set,
 * otherwise a JSON file store. The instance is cached for the process.
 */
export function getStore(): Promise<Store> {
  globalForStore._quickStore ??= createStore();
  return globalForStore._quickStore;
}
