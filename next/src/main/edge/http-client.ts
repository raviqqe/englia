import { FetchHttpClient } from "@dictionary/application/infrastructure";
import { type HttpClient } from "@dictionary/application/infrastructure";

export const httpClient: HttpClient = new FetchHttpClient();
