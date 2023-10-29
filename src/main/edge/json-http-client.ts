import { DefaultJsonHttpClient } from "@/infrastructure/http/default-json-http-client.js";
import { type JsonHttpClient } from "@/infrastructure/http/json-http-client.js";
import { httpClient } from "./http-client.js";

export const jsonHttpClient: JsonHttpClient = new DefaultJsonHttpClient(
  httpClient,
);
