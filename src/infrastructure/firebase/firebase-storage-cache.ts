import { join } from "path";
import { App } from "firebase-admin/app";
import { getStorage, Storage } from "firebase-admin/storage";
import { ICache } from "../cache";

const versionField = "__cacheVersion";

export class FirebaseStorageCache implements ICache<string> {
  private readonly storage: Storage;

  constructor(
    app: App,
    private readonly bucketName: string,
    private readonly version: number
  ) {
    this.storage = getStorage(app);
  }

  public async get(id: string): Promise<string | null> {
    const file = await this.storage
      .bucket(this.bucketName)
      .get(this.convertId(id));

    const data = file.data() as (T & { [versionField]: number }) | undefined;

    return data && data[versionField] === this.version ? data : null;
  }

  public async set(id: string, data: string): Promise<void> {
    await this.storage
      .bucket(this.bucketName)
      .create(this.convertId(id))
      .set({ ...data, [versionField]: this.version });
  }

  private convertId(id: string): string {
    return id.replaceAll("/", "_");
  }
}
