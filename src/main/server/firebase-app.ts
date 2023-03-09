import { firebaseKeyPath } from "./google-service-accounts";
import configuration from "@/configuration.json";
import { FirebaseAdminInitializer } from "@/infrastructure/firebase/firebase-admin-initializer";

export const firebaseApp = new FirebaseAdminInitializer(
  configuration.firebase.storageBucket,
  firebaseKeyPath
).initialize();
