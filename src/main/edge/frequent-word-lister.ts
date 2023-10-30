import { FrequentWordLister } from "@/infrastructure/frequent-word-lister.js";
import { textHttpClient } from "./text-http-client.js";

export const frequentWordLister = new FrequentWordLister(textHttpClient);
