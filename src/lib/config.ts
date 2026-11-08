/**
 * Central place for reading runtime configuration.
 * Values are read lazily (inside functions) so tests can change process.env.
 */

/** Directory where the JSON fallback store keeps its files. */
export function getDataDir(): string {
  if (process.env.DATA_DIR) return process.env.DATA_DIR;
  // Vercel's filesystem is read-only except for /tmp (data there is ephemeral).
  if (process.env.VERCEL) return "/tmp/quick-data";
  return `${process.cwd()}/.data`;
}

/** Maximum number of write requests allowed per IP per minute. */
export function getRateLimitMax(): number {
  const value = Number.parseInt(process.env.RATE_LIMIT_MAX ?? "", 10);
  return Number.isFinite(value) && value > 0 ? value : 5;
}

/** Secret that protects the admin endpoints (empty string = disabled). */
export function getAdminApiKey(): string {
  return process.env.ADMIN_API_KEY ?? "";
}

/** MongoDB connection string (empty string = use the JSON fallback store). */
export function getMongoUri(): string {
  return process.env.MONGODB_URI?.trim() ?? "";
}

/** Name of the MongoDB database. */
export function getMongoDbName(): string {
  return process.env.MONGODB_DB?.trim() || "quick";
}

/** Maximum accepted size of a JSON request body, in bytes. */
export const MAX_BODY_BYTES = 10 * 1024;
