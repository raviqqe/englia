import { apiAccessToken, baseUrl } from "~/environment.js";
import { ServerApiClient } from "~/infrastructure/server-api-client.js";

export const serverApiClient = new ServerApiClient(apiAccessToken, baseUrl);
