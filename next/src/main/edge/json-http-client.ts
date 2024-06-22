import { DefaultJsonHttpClient, type JsonHttpClient } from "@dictionary/http";
import { httpClient } from "./http-client.js";

export const jsonHttpClient: JsonHttpClient = new DefaultJsonHttpClient(
  httpClient,
);
