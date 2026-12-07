import { DefaultTextHttpClient, type TextHttpClient } from "@dictionary/http";
import { httpClient } from "./http-client.js";

export const textHttpClient: TextHttpClient = new DefaultTextHttpClient(
  httpClient,
);
