import { KyTextHttpClient, type TextHttpClient } from "@/infrastructure.js";

export const textHttpClient: TextHttpClient = new KyTextHttpClient();
