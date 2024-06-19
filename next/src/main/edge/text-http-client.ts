import { DefaultTextHttpClient } from "@dictionary/application/infrastructure";
import { type TextHttpClient } from "@dictionary/application/infrastructure";
import { httpClient } from "./http-client.js";

export const textHttpClient: TextHttpClient = new DefaultTextHttpClient(
  httpClient,
);
