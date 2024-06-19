import { textHttpClient } from "./text-http-client.js";
import { FrequentWordLister } from "@dictionary/application/infrastructure";

export const frequentWordLister = new FrequentWordLister(textHttpClient);
