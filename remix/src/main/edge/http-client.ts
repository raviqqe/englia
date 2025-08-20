import { FetchHttpClient, type HttpClient } from "@dictionary/http";

export const httpClient: HttpClient = new FetchHttpClient({
  "user-agent": "englia dictionary",
});
