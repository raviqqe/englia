import { type HttpRequestOptions } from "./http-client.js";

export interface JsonHttpClient {
  fetch: (url: string, options?: JsonHttpRequestOptions) => Promise<unknown>;
}

export interface JsonHttpRequestOptions
  extends Omit<HttpRequestOptions, "body"> {
  body?: unknown;
}
