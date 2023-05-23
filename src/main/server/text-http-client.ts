import { KyTextHttpClient } from "@/infrastructure/http/ky-text-http-client";
import { type TextHttpClient } from "@/infrastructure";

export const textHttpClient: TextHttpClient = new KyTextHttpClient();
