import { join } from "node:path";
import type { App } from "firebase-admin/app";
import { getStorage, type Storage } from "firebase-admin/storage";
import { Cache } from "../cache.js";

export class FirebaseStorageCache<T> extends Cache<T> {
  private readonly storage: Storage;
  private readonly directoryName: string;

  public constructor(app: App, directoryName: string) {
    super();

    this.storage = getStorage(app);
    this.directoryName = directoryName;
  }

  public async get(key: string): Promise<T | undefined> {
    const file = this.getFile(key);

    if (!(await file.exists())[0]) {
      return undefined;
    }

    const [buffer] = await file.download();

    return JSON.parse(buffer.toString()) as T;
  }

  public async set(key: string, data: T): Promise<void> {
    await this.getFile(key).save(JSON.stringify(data));
  }

  private getFile(key: string) {
    return this.storage
      .bucket()
      .file(join(this.directoryName, this.convertKey(key)));
  }

  private convertKey(key: string): string {
    return key.replaceAll("/", "_");
  }
}
