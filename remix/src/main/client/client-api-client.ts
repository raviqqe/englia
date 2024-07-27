import { baseUrl } from "~/environment.js";
import { ClientApiClient } from "~/infrastructure/client-api-client.js";

export const clientApiClient = new ClientApiClient(
  typeof window === "object" ? undefined : baseUrl,
);
