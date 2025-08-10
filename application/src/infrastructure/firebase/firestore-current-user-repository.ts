import type { User } from "@dictionary/domain";
import type { FirebaseApp } from "firebase/app";
import type { Auth } from "firebase/auth";
import {
  collection,
  doc,
  type Firestore,
  getDoc,
  getFirestore,
} from "firebase/firestore/lite";
import type { CurrentUserRepository } from "../current-user-repository.js";

export class FirestoreCurrentUserRepository implements CurrentUserRepository {
  private readonly firestore: Firestore;
  private readonly auth: Auth;

  public constructor(app: FirebaseApp, auth: Auth) {
    this.firestore = getFirestore(app);
    this.auth = auth;
  }

  public async find(): Promise<User> {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error("User not authenticated");
    }

    return {
      subscribed: false,
      ...(
        await getDoc(doc(collection(this.firestore, "users"), user.uid))
      ).data(),
    };
  }
}
