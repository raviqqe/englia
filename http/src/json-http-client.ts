import { type HttpRequestOptions } from "./http-client.js";

export interface JsonHttpRequestOptions
  extends Omit<HttpRequestOptions, "body"> {
  body?: unknown;
}

export interface JsonHttpClient {
  fetch: (url: string, options?: JsonHttpRequestOptions) => Promise<unknown>;
}
