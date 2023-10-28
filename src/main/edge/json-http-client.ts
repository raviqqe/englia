import { type JsonHttpClient } from "@/infrastructure/http/json-http-client.js";
import { KyJsonHttpClient } from "@/infrastructure/http/ky-json-http-client.js";

export const jsonHttpClient: JsonHttpClient = new KyJsonHttpClient();
