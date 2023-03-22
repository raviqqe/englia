export interface TextHttpClient {
  get: (url: string) => Promise<string>;
}
