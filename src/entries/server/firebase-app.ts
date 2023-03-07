import { FirebaseAdminInitializer } from "@/infrastructure/firebase/firebase-admin-initializer";
import configuration from "@/configuration.json";
import { firebaseKeyPath } from "./google-service-accounts";

export const firebaseApp = new FirebaseAdminInitializer(
  configuration.firebase.storageBucket,
  firebaseKeyPath
).initialize();
