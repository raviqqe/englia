import { isBrowser } from "~/app/utility.js";
import { apiAccessToken, baseUrl } from "~/environment.js";
import { ClientApiClient } from "~/infrastructure/client-api-client.js";

export const clientApiClient = new ClientApiClient(
  apiAccessToken,
  isBrowser ? undefined : baseUrl,
);
