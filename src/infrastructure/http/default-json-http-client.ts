import { type HttpClient } from "./http-client.js";
import {
  type JsonHttpRequestOptions,
  type JsonHttpClient,
} from "./json-http-client.js";

export class DefaultJsonHttpClient implements JsonHttpClient {
  constructor(private readonly client: HttpClient) {}

  public async fetch(
    url: string,
    { body, ...rest }: JsonHttpRequestOptions = {},
  ): Promise<unknown> {
    return (
      await this.client.fetch(url, {
        ...rest,
        ...(typeof body === "undefined" ? {} : { body: JSON.stringify(body) }),
        headers: { contentType: "application/json" },
      })
    ).json();
  }
}
