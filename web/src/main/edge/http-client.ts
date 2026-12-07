import configuration from "@dictionary/application/configuration";
import { FetchHttpClient, type HttpClient } from "@dictionary/http";

// Wiktionary and Wikipedia impose stricter rate limits on clients whose user
// agents carry no contact information.
export const httpClient: HttpClient = new FetchHttpClient({
  "user-agent": `${configuration.name} (https://${configuration.domain.main})`,
});
