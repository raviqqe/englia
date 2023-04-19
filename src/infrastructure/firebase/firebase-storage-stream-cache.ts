import { join } from "path";
import { type App } from "firebase-admin/app";
import { getStorage, type Storage } from "firebase-admin/storage";
import { ByteStream, StreamCache } from "../stream-cache";

export class FirebaseStorageStreamCache extends StreamCache {
  private readonly storage: Storage;

  constructor(app: App, private readonly directoryName: string) {
    super();

    this.storage = getStorage(app);
  }

  public async get(key: string): Promise<ByteStream | null> {
    const file = this.getFile(key);

    if (!(await file.exists())[0]) {
      return null;
    }

    return file.requestStream({ uri: "." }).read();
  }

  public async set(key: string, value: ByteStream): Promise<void> {
    this.getFile(key).createWriteStream().write(value);
  }

  private getFile(id: string) {
    return this.storage
      .bucket()
      .file(join(this.directoryName, this.convertKey(id)));
  }

  private convertKey(id: string): string {
    return id.replaceAll("/", "_");
  }
}
