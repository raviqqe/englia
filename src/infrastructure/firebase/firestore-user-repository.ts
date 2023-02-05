import firebase from "firebase-admin/app";
import { Firestore, getFirestore } from "firebase-admin/firestore";
import { IUserRepository } from "../user-repository";
import { IUser } from "@/domain";

export class FirestoreUserRepository implements IUserRepository {
  private readonly firestore: Firestore;

  constructor(app: firebase.App) {
    this.firestore = getFirestore(app);
  }

  public async get(id: string): Promise<IUser> {
    const document = await this.firestore.doc(this.getPath(id)).get();

    return { subscribed: false, ...document.data() };
  }

  public async set(id: string, data: IUser): Promise<void> {
    await this.firestore.doc(this.getPath(id)).set(data);
  }

  private getPath(id: string): string {
    return "version/1/users/" + id;
  }
}
