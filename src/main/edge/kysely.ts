import { CacheDatabase } from "@/infrastructure/postgres-cache.js";
import { createKysely } from "@vercel/postgres-kysely";

export const kysely = createKysely<CacheDatabase>();
