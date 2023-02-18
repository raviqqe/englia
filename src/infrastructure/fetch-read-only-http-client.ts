import { IReadOnlyHttpClient } from "./read-only-http-client";

export class FetchReadOnlyHttpClient implements IReadOnlyHttpClient {
  public async get(url: string): Promise<unknown> {
    return (await fetch(url)).json();
  }
}
