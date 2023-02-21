import { App } from "firebase-admin/app";
import { getStorage, Storage } from "firebase-admin/storage";
import { join } from "path";
import { ICache } from "../cache";

const versionField = "cache_version";

export class FirebaseStorageCache<T> implements ICache<T> {
  private readonly storage: Storage;

  constructor(
    app: App,
    private readonly directoryName: string,
    private readonly version: number
  ) {
    this.storage = getStorage(app);
  }

  public async get(id: string): Promise<T | null> {
    const file = this.getFile(id);

    if (
      !(await file.exists())[0] ||
      (await file.getMetadata())[0][versionField] !== this.version
    ) {
      return null;
    }

    const [buffer] = await file.download();

    return JSON.parse(buffer.toString());
  }

  public async set(id: string, data: T): Promise<void> {
    const file = this.getFile(id);

    await file.save(JSON.stringify(data));
    await file.setMetadata({ [versionField]: this.version });
  }

  private getFile(id: string) {
    return this.storage
      .bucket()
      .file(join(this.directoryName, this.convertId(id)));
  }

  private convertId(id: string): string {
    return id.replaceAll("/", "_");
  }
}
