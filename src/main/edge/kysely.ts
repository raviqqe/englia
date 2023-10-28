import { createKysely } from "@vercel/postgres-kysely";
import { type CacheDatabase } from "@/infrastructure/postgres-cache.js";

export const kysely = createKysely<CacheDatabase>();
