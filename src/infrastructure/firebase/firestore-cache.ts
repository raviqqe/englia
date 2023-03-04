import { join } from "path";
import { type App } from "firebase-admin/app";
import { type Firestore, getFirestore } from "firebase-admin/firestore";
import { type ICache } from "../cache";
import { formatJson } from "@/domain/utilities/server";

const versionField = "__cacheVersion";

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

    const data = document.data() as
      | (T & { [versionField]: number })
      | undefined;

    return data && data[versionField] === this.version
      ? formatJson(data)
      : null;
  }

  public async set(id: string, data: T): Promise<void> {
    const document = this.firestore.doc(
      join(this.collectionPath, this.convertId(id))
    );
    const version = (await document.get()).data()?.[versionField];

    if (version > this.version) {
      return;
    }

    await document.set({ ...data, [versionField]: this.version });
  }

  private convertId(id: string): string {
    return id.replaceAll("/", "_");
  }
}
