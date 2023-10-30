import { ProxyDictionaryService } from "@/infrastructure/proxy-dictionary-service.js";
import { serverApiClient } from "./server-api-client.js";

export const proxyDictionaryService = new ProxyDictionaryService(
  serverApiClient,
);
