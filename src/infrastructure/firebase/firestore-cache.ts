import { App } from "firebase-admin/app";
import { Firestore, getFirestore } from "firebase-admin/firestore";
import { join } from "path";
import { ICache } from "../cache";

export class FirestoreCache<T extends Record<string, unknown>>
  implements ICache<T>
{
  private readonly firestore: Firestore;

  constructor(private readonly collectionPath: string, app: App) {
    this.firestore = getFirestore(app);
  }

  public async get(id: string): Promise<T | null> {
    const document = await this.firestore
      .doc(join(this.collectionPath, id))
      .get();

    return (document.data() as T) ?? null;
  }

  public async set(id: string, data: T): Promise<void> {
    await this.firestore.doc(join(this.collectionPath, id)).set(data);
  }
}
