export interface TextHttpClient {
  fetch: (url: string) => Promise<string>;
}
