import { App } from "firebase-admin/app";
import { getStorage, Storage } from "firebase-admin/storage";
import { ICache } from "../cache";

const versionLabel = "cache_version";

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

    return file;
  }

  public async set(id: string, data: string): Promise<void> {
    await this.storage.bucket(this.bucketName).create(this.convertId(id), data);
  }

  private convertId(id: string): string {
    return id.replaceAll("/", "_");
  }
}
