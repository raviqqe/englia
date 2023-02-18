export interface IJsonHttpClient {
  get: (url: string) => Promise<unknown>;
}
