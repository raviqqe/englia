export interface JsonHttpClient {
  get: (url: string) => Promise<unknown>;
}
