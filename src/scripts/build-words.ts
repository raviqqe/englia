import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import configuration from "@/configuration.json";
import { FirebaseAdminInitializer } from "@/infrastructure/firebase/firebase-admin-initializer.js";
import { GoogleServiceAccountInitializer } from "@/infrastructure/google-service-account-initializer.js";
import { ValidWordLister } from "@/infrastructure/valid-word-lister.js";

const dataDirectory = "data";
const firebaseKeyName = "FIREBASE_SERVICE_ACCOUNT";

const firebaseKeyPath = await new GoogleServiceAccountInitializer().initialize(
  firebaseKeyName,
);
const firebaseApp = new FirebaseAdminInitializer(
  configuration.firebase.app.storageBucket,
  firebaseKeyPath,
).initialize();

export const validWordLister = new ValidWordLister(firebaseApp);

await mkdir(dataDirectory, { recursive: true });
await writeFile(
  join(dataDirectory, "words.json"),
  JSON.stringify(await validWordLister.list()),
);
