import { FirestoreSubscriptionRepository } from "@/infrastructure/firebase/firestore-subscription-repository";
import { ISubscriptionRepository } from "@/infrastructure/subscription-repository";
import { firebaseApp } from "./firebase-app";

export const subscriptionRepository: ISubscriptionRepository =
  new FirestoreSubscriptionRepository(firebaseApp);
