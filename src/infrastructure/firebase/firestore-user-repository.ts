import firebase from "firebase-admin/app";
import {
  Firestore,
  getFirestore,
  DocumentReference,
  DocumentData,
} from "firebase-admin/firestore";
import { IUserRepository } from "../user-repository";
import { IUser } from "@/domain";

const collectionPath = "version/1/users/";

export class FirestoreUserRepository implements IUserRepository {
  private readonly firestore: Firestore;

  constructor(app: firebase.App) {
    this.firestore = getFirestore(app);
  }

  public async get(id: string): Promise<IUser> {
    const document = await this.getDocument(id).get();

    return { subscribed: false, ...document.data() };
  }

  public async set(id: string, data: IUser): Promise<void> {
    await this.getDocument(id).set(data);
  }

  private getDocument(id: string): DocumentReference<DocumentData> {
    return this.firestore.doc(collectionPath + id);
  }
}
