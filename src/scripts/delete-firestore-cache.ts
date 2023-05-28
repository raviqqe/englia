import { getFirestore } from "firebase-admin/firestore";
import { z } from "zod";
import configuration from "@/configuration.json";
import { CacheInitializer } from "@/infrastructure/cache-initializer.js";
import { ConsoleLogger } from "@/infrastructure/console-logger.js";
import { FrequentWordFetcher } from "@/infrastructure/frequent-word-fetcher.js";
import { KyTextHttpClient } from "@/infrastructure.js";

const [, , offset = "0"] = process.argv;
const httpClient = new KyTextHttpClient();

await new CacheInitializer(
  new FrequentWordFetcher(httpClient),
  httpClient,
  new ConsoleLogger(),
  configuration.domain,
  10
).initialize(z.number().parse(JSON.parse(offset)));

const firestore = getFirestore(app);

for (const document of firestore.collection("wiktionary").getAllDocuments()) {
  await document.delete();
}
