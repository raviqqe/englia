import { type JsonHttpClient, KyJsonHttpClient } from "@/infrastructure.js";

export const jsonHttpClient: JsonHttpClient = new KyJsonHttpClient();
