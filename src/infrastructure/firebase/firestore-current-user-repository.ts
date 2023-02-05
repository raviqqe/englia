import { FirebaseApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";
import {
  doc,
  collection,
  CollectionReference,
  Firestore,
  getDoc,
  getFirestore,
} from "firebase/firestore";
import { ICurrentUserRepository } from "../current-user-repository";
import { IUser } from "@/domain";

export class FirestoreCurrentUserRepository implements ICurrentUserRepository {
  private readonly auth: Auth;
  private readonly firestore: Firestore;

  constructor(app: FirebaseApp) {
    this.auth = getAuth(app);
    this.firestore = getFirestore(app);
  }

  public async get(): Promise<IUser> {
    const user = this.auth.currentUser;

    if (!user) {
      throw new Error("User not authenticated");
    }

    const document = await getDoc(
      doc(
        collection(
          this.firestore,
          "version/1/users"
        ) as CollectionReference<IUser>,
        user.uid
      )
    );

    return { subscribed: false, ...document.data() };
  }
}
