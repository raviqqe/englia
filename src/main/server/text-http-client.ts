import { KyTextHttpClient, type TextHttpClient } from "@/infrastructure";

export const textHttpClient: TextHttpClient = new KyTextHttpClient();
