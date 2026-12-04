import { config } from "dotenv";
import { resolve } from "node:path";

config({ path: resolve(process.cwd(), "../../.env") });

const { buildApp } = await import("./app");
const { createDb } = await import("./db/client");
const { envFromProcess } = await import("./env");
const { createS3Presigner } = await import("./lib/s3");

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) throw new Error("DATABASE_URL is required");

const env = envFromProcess();
const { pool } = createDb(dbUrl);

const uploads = createS3Presigner(env);

const app = buildApp({
  pool,
  env,
  uploads,
});

const port = Number(process.env.API_PORT ?? 8787);

export default {
  port,
  fetch: app.fetch,
};;