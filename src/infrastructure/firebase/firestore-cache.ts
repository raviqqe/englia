import { join } from "path";
import { type App } from "firebase-admin/app";
import {
  type Firestore,
  type DocumentReference,
  getFirestore,
} from "firebase-admin/firestore";
import { Cache } from "../cache.js";
import { canonicalizeJson } from "@/domain/utility.js";

const versionField = "__cacheVersion";

export class FirestoreCache<T extends object> extends Cache<T> {
  private readonly firestore: Firestore;

  constructor(
    app: App,
    private readonly collectionPath: string,
    private readonly version: number,
  ) {
    super();

    this.firestore = getFirestore(app);
  }

  public async get(key: string): Promise<T | undefined> {
    if (!key) {
      return undefined;
    }

    const document = await this.getDocument(key).get();
    const data = document.data();

    return data && data[versionField] === this.version
      ? canonicalizeJson(data)
      : undefined;
  }

  public async set(key: string, value: T): Promise<void> {
    if (!key) {
      return;
    }

    const document = this.getDocument(key);
    const version = (await document.get()).data()?.[versionField];

    if (version && version > this.version) {
      return;
    }

    await document.set({ ...value, [versionField]: this.version });
  }

  private getDocument(
    key: string,
  ): DocumentReference<T & { [versionField]: number }> {
    return this.firestore.doc(
      join(this.collectionPath, this.convertId(key)),
    ) as DocumentReference<T & { [versionField]: number }>;
  }

  private convertId(key: string): string {
    return key.replaceAll("/", "_");
  }
}
