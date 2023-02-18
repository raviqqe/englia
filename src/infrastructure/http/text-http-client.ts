export interface ITextHttpClient {
  get: (url: string) => Promise<string>;
}
