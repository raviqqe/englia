import { KyTextHttpClient } from "@/infrastructure/http/ky-text-http-client.js";
import { type TextHttpClient } from "@/infrastructure/http/text-http-client.js";

export const textHttpClient: TextHttpClient = new KyTextHttpClient();
