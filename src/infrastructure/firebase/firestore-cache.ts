import { join } from "path";
import { type App } from "firebase-admin/app";
import {
  type Firestore,
  type DocumentReference,
  getFirestore,
} from "firebase-admin/firestore";
import { Cache } from "../cache.js";
import { formatJson } from "@/domain/utilities/server.js";

const versionField = "__cacheVersion";

export class FirestoreCache<T extends object> extends Cache<T> {
  private readonly firestore: Firestore;

  constructor(
    app: App,
    private readonly collectionPath: string,
    private readonly version: number
  ) {
    super();

    this.firestore = getFirestore(app);
  }

  public async get(id: string): Promise<T | null> {
    const document = await this.getDocument(id).get();
    const data = document.data();

    return data && data[versionField] === this.version
      ? formatJson(data)
      : null;
  }

  public async set(id: string, data: T): Promise<void> {
    const document = this.getDocument(id);
    const version = (await document.get()).data()?.[versionField];

    if (version && version > this.version) {
      return;
    }

    await document.set({ ...data, [versionField]: this.version });
  }

  private getDocument(
    id: string
  ): DocumentReference<T & { [versionField]: number }> {
    return this.firestore.doc(
      join(this.collectionPath, this.convertId(id))
    ) as DocumentReference<T & { [versionField]: number }>;
  }

  private convertId(id: string): string {
    return id.replaceAll("/", "_");
  }
}
