import { FirebaseApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";
import {
  doc,
  collection,
  Firestore,
  getDoc,
  getFirestore,
} from "firebase/firestore";
import { ICurrentUserRepository } from "../current-user-repository.js";
import { IUser } from "@/domain/index.js";

export class FirestoreCurrentUserRepository implements ICurrentUserRepository {
  private readonly auth: Auth;
  private readonly firestore: Firestore;

  constructor(app: FirebaseApp) {
    this.auth = getAuth(app);
    this.firestore = getFirestore(app);
  }

  public async find(): Promise<IUser> {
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
