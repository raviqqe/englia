import { GotJsonHttpClient, type IJsonHttpClient } from "@/infrastructure";

export const jsonHttpClient: IJsonHttpClient = new GotJsonHttpClient();
