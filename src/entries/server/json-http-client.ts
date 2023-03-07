import { GotJsonHttpClient, IJsonHttpClient } from "@/infrastructure";

export const jsonHttpClient: IJsonHttpClient = new GotJsonHttpClient();
