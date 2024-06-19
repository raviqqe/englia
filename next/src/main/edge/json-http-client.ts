import { httpClient } from "./http-client.js";
import { DefaultJsonHttpClient } from "@dictionary/application/infrastructure";
import { type JsonHttpClient } from "@dictionary/application/infrastructure";

export const jsonHttpClient: JsonHttpClient = new DefaultJsonHttpClient(
  httpClient,
);
