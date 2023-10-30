import { textHttpClient } from "./text-http-client.js";
import { FrequentWordLister } from "@/infrastructure/frequent-word-lister.js";

export const frequentWordLister = new FrequentWordLister(textHttpClient);
