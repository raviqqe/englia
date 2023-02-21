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
    const file = this.getFile(id);

    if (!(await file.exists())[0]) {
      return null;
    }

    const response = await file.download();

    return response.toString();
  }

  public async set(id: string, data: string): Promise<void> {
    const file = this.getFile(id);

    await file.save(data);
    await file.setMetadata({ [versionLabel]: this.version });
  }

  private getFile(id: string) {
    return this.storage.bucket(this.bucketName).file(this.convertId(id));
  }

  private convertId(id: string): string {
    return id.replaceAll("/", "_");
  }
}
