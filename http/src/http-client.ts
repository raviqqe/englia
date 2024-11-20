export interface HttpClient {
  fetch(url: string, options?: HttpRequestOptions): Promise<Response>;
}

export type HttpRequestOptions = Pick<
  RequestInit,
  "body" | "headers" | "method"
>;
