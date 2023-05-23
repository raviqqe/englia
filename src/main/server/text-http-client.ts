import { type TextHttpClient } from "@/infrastructure";
import { KyTextHttpClient } from "@/infrastructure/http/ky-text-http-client";

export const textHttpClient: TextHttpClient = new KyTextHttpClient();
