import { internalTrafficToken } from "~/environment/edge.js";
import { baseUrl } from "~/environment.js";
import { ServerApiClient } from "~/infrastructure/server-api-client.js";

export const serverApiClient = new ServerApiClient(
  baseUrl,
  internalTrafficToken,
);
