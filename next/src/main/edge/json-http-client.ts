import { DefaultJsonHttpClient } from "@dictionary/application/infrastructure";
import { type JsonHttpClient } from "@dictionary/application/infrastructure";
import { httpClient } from "./http-client.js";

export const jsonHttpClient: JsonHttpClient = new DefaultJsonHttpClient(
  httpClient,
);
