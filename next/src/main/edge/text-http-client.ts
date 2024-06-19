import { httpClient } from "./http-client.js";
import { DefaultTextHttpClient } from "@dictionary/application/infrastructure";
import { type TextHttpClient } from "@dictionary/application/infrastructure";

export const textHttpClient: TextHttpClient = new DefaultTextHttpClient(
  httpClient,
);
