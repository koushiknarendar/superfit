import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const url = (process.env.DATABASE_URL && process.env.DATABASE_URL.length > 20)
  ? process.env.DATABASE_URL
  : "postgresql://placeholder:placeholder@ep-placeholder.us-east-1.aws.neon.tech/placeholder?sslmode=require";
const sql = neon(url);
export const db = drizzle(sql, { schema });

export * from "./schema";
