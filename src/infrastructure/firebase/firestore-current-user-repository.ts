import { type FirebaseApp } from "firebase/app";
import { type Auth, getAuth } from "firebase/auth";
import {
  doc,
  collection,
  type Firestore,
  getDoc,
  getFirestore,
} from "firebase/firestore";
import { type ICurrentUserRepository } from "../current-user-repository.js";
import { type IUser } from "@/domain/index.js";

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
