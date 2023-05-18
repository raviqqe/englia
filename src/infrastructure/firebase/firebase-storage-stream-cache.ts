import { join } from "path";
import { Readable, Writable } from "stream";
import { type App } from "firebase-admin/app";
import { getStorage, type Storage } from "firebase-admin/storage";
import { type ByteStream, StreamCache } from "../stream-cache.js";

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

    return Readable.toWeb(file.createReadStream()) as ByteStream;
  }

  public async set(key: string, value: ByteStream): Promise<void> {
    await value.pipeTo(Writable.toWeb(this.getFile(key).createWriteStream()));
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
