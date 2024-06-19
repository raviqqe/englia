import {
  FetchHttpClient,
  type HttpClient,
} from "@dictionary/application/infrastructure";

export const httpClient: HttpClient = new FetchHttpClient();
