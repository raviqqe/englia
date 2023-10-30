export type HttpRequestOptions = Pick<RequestInit, "method">;

export interface HttpClient {
  fetch(url: string, options?: HttpRequestOptions): Promise<Response>;
}
