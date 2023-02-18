export interface IReadOnlyHttpClient {
  get: (url: string) => Promise<unknown>;
}
