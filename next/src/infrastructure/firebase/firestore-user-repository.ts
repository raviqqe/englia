import { join } from "path";
import { type App } from "firebase-admin/app";
import {
  type Firestore,
  getFirestore,
  type DocumentReference,
} from "firebase-admin/firestore";
import { type UserRepository } from "../user-repository.js";
import { type User } from "@dictionary/domain";

const collectionPath = "users";

export class FirestoreUserRepository implements UserRepository {
  private readonly firestore: Firestore;

  constructor(app: App) {
    this.firestore = getFirestore(app);
  }

  public async find(id: string): Promise<User> {
    return {
      subscribed: false,
      ...(await this.getDocument(id).get()).data(),
    };
  }

  public async update(id: string, data: Partial<User>): Promise<void> {
    await this.getDocument(id).update(data);
  }

  private getDocument(id: string): DocumentReference {
    return this.firestore.doc(join(collectionPath, id));
  }
}
