import { DefaultTextHttpClient } from "@/infrastructure/http/default-text-http-client.js";
import { TextHttpClient } from "@/infrastructure/http/text-http-client.js";
import { httpClient } from "./http-client.js";

export const textHttpClient: TextHttpClient = new DefaultTextHttpClient(
  httpClient,
);
