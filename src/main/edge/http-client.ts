import { FetchHttpClient } from "@/infrastructure/http/fetch-http-client.js";
import { HttpClient } from "@/infrastructure/http/http-client.js";

export const httpClient: HttpClient = new FetchHttpClient();
