import { type FirebaseApp } from "firebase/app";
import { type Auth } from "firebase/auth";
import {
  doc,
  collection,
  type Firestore,
  getDoc,
  getFirestore,
} from "firebase/firestore/lite";
import { type CurrentUserRepository } from "../current-user-repository.js";
import { type User } from "@dictionary/domain";

export class FirestoreCurrentUserRepository implements CurrentUserRepository {
  private readonly firestore: Firestore;

  constructor(
    app: FirebaseApp,
    private readonly auth: Auth,
  ) {
    this.firestore = getFirestore(app);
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
