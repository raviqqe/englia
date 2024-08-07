import { isBrowser } from "~/app/utility.js";
import { baseUrl } from "~/environment.js";
import { ClientApiClient } from "~/infrastructure/client-api-client.js";

export const clientApiClient = new ClientApiClient(
  isBrowser ? undefined : baseUrl,
);
