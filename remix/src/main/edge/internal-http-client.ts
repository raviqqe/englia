import { FetchHttpClient, type HttpClient } from "@dictionary/http";
import { internalTrafficToken } from "~/environment/edge.js";

export const internalHttpClient: HttpClient = new FetchHttpClient({
  authorization: `Bearer ${internalTrafficToken}`,
  "user-agent": "englia dictionary",
});
