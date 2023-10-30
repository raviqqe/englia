export interface HttpClient {
  fetch(url: string, options?: Pick<RequestInit, "method">): Promise<Response>;
}
