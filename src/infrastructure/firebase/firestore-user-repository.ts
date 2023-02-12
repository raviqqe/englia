import { join } from "path";
import { App } from "firebase-admin/app";
import {
  Firestore,
  getFirestore,
  DocumentReference,
} from "firebase-admin/firestore";
import { IUserRepository } from "../user-repository";
import { IUser } from "@/domain";

const collectionPath = "users";

export class FirestoreUserRepository implements IUserRepository {
  private readonly firestore: Firestore;

  constructor(app: App) {
    this.firestore = getFirestore(app);
  }

  public async get(id: string): Promise<IUser> {
    return {
      googlePlayPurchaseToken: null,
      subscribed: false,
      ...(await this.getDocument(id).get()).data(),
    };
  }

  public async set(id: string, data: IUser): Promise<void> {
    await this.getDocument(id).set(data);
  }

  public async isGooglePlayPurchaseTokenUsed(token: string): Promise<boolean> {
    return (
      (
        await this.firestore
          .collection(collectionPath)
          .where("googlePlayPurchaseToken", "==", token)
          .get()
      ).docs.length > 0
    );
  }

  private getDocument(id: string): DocumentReference {
    return this.firestore.doc(join(collectionPath, id));
  }
}
