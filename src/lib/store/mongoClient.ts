import { MongoClient, type Db } from "mongodb";
import { getMongoDbName, getMongoUri } from "../config";

/**
 * The connection promise is cached on globalThis, so hot reloads in development
 * and warm serverless invocations reuse one connection instead of opening many.
 */
const globalForMongo = globalThis as typeof globalThis & {
  _quickMongoClient?: Promise<MongoClient>;
};

export async function getMongoDb(): Promise<Db> {
  const uri = getMongoUri();
  if (!uri) throw new Error("MONGODB_URI is not set");
  globalForMongo._quickMongoClient ??= new MongoClient(uri).connect();
  const client = await globalForMongo._quickMongoClient;
  return client.db(getMongoDbName());
}
