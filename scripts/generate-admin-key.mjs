// Prints a random secret you can use as ADMIN_API_KEY.
//   npm run keygen
import { randomBytes } from "node:crypto";

const key = randomBytes(32).toString("hex");

console.log("\nYour new ADMIN_API_KEY (keep it secret, never commit it):\n");
console.log(`ADMIN_API_KEY=${key}\n`);
console.log("Paste the line above into .env.local (and into your hosting provider's environment variables).\n");
