import { FrequentWordLister } from "@dictionary/application/infrastructure";
import { textHttpClient } from "./text-http-client.js";

export const frequentWordLister = new FrequentWordLister(textHttpClient);
