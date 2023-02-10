import { FirebaseApp } from "firebase/app";
import {
  doc,
  collection,
  Firestore,
  getDoc,
  getFirestore,
} from "firebase/firestore";
import { IUser } from "@/domain";
import { ICache } from "../cache";

export class FirestoreCache<T> implements ICache<T> {
  private readonly firestore: Firestore;

  constructor(private readonly collectionPath: string, app: FirebaseApp) {
    this.firestore = getFirestore(app);
  }

  public async get(): Promise<IUser> {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error("User not authenticated");
    }

    const document = await getDoc(
      doc(collection(this.firestore, "users"), user.uid)
    );

    return {
      googlePlayPurchaseToken: null,
      subscribed: false,
      ...document.data(),
    };
  }
}
