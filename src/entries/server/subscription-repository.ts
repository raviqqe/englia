import { firebaseApp } from "./firebase-app";
import { FirestoreSubscriptionRepository } from "@/infrastructure/firebase/firestore-subscription-repository";
import { type ISubscriptionRepository } from "@/infrastructure/subscription-repository";

export const subscriptionRepository: ISubscriptionRepository =
  new FirestoreSubscriptionRepository(firebaseApp);
