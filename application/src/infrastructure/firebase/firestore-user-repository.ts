import { join } from "node:path";
import type { User } from "@dictionary/domain";
import type { App } from "firebase-admin/app";
import {
  type DocumentReference,
  type Firestore,
  getFirestore,
} from "firebase-admin/firestore";
import type { UserRepository } from "../user-repository.js";

const collectionPath = "users";

export class FirestoreUserRepository implements UserRepository {
  private readonly firestore: Firestore;

  public constructor(app: App) {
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
