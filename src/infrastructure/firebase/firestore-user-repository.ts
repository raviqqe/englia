import { join } from "path";
import { type App } from "firebase-admin/app";
import {
  type Firestore,
  getFirestore,
  type DocumentReference,
} from "firebase-admin/firestore";
import { type IUserRepository } from "../user-repository.js";
import { type IUser } from "@/domain/index.js";

const collectionPath = "users";

export class FirestoreUserRepository implements IUserRepository {
  private readonly firestore: Firestore;

  constructor(app: App) {
    this.firestore = getFirestore(app);
  }

  public async find(id: string): Promise<IUser> {
    return {
      subscribed: false,
      ...(await this.getDocument(id).get()).data(),
    };
  }

  public async update(id: string, data: Partial<IUser>): Promise<void> {
    await this.getDocument(id).update(data);
  }

  private getDocument(id: string): DocumentReference {
    return this.firestore.doc(join(collectionPath, id));
  }
}
