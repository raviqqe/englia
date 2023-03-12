import { type FirebaseApp } from "firebase/app";
import { type Auth } from "firebase/auth";
import {
  doc,
  collection,
  type Firestore,
  getDoc,
  getFirestore,
} from "firebase/firestore/lite";
import { type ICurrentUserRepository } from "../current-user-repository";
import { type IUser } from "@/domain";

export class FirestoreCurrentUserRepository implements ICurrentUserRepository {
  private readonly firestore: Firestore;

  constructor(app: FirebaseApp, private readonly auth: Auth) {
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
