import { join } from "path";
import { Cache } from "./cache.js";
import { canonicalizeJson } from "@/domain/utility.js";

const versionField = "__cacheVersion";

export class PostgresCache<T extends object> extends Cache<T> {
  constructor(
    private readonly table: string,
    private readonly version: number,
  ) {
    super();
  }

  public async get(key: string): Promise<T | null> {
    if (!key) {
      return null;
    }

    const document = await this.getDocument(key).get();
    const data = document.data();

    return data && data[versionField] === this.version
      ? canonicalizeJson(data)
      : null;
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
    return this.postgres.doc(
      join(this.collectionPath, this.convertId(key)),
    ) as DocumentReference<T & { [versionField]: number }>;
  }

  private convertId(key: string): string {
    return key.replaceAll("/", "_");
  }
}
