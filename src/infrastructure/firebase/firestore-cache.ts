import { join } from "path";
import { App } from "firebase-admin/app";
import { Firestore, getFirestore } from "firebase-admin/firestore";
import { ICache } from "../cache";

export class FirestoreCache<T extends object> implements ICache<T> {
  private readonly firestore: Firestore;

  constructor(
    app: App,
    private readonly collectionPath: string,
    private readonly version: number
  ) {
    this.firestore = getFirestore(app);
  }

  public async get(id: string): Promise<T | null> {
    const document = await this.firestore
      .doc(join(this.collectionPath, this.convertId(id)))
      .get();

    const data = document.data() as (T & { version: number }) | undefined;

    return data && data.version === this.version ? data : null;
  }

  public async set(id: string, data: T): Promise<void> {
    await this.firestore
      .doc(join(this.collectionPath, this.convertId(id)))
      .set({ ...data, version: this.version });
  }

  private convertId(id: string): string {
    return id.replaceAll("/", "_");
  }
}
