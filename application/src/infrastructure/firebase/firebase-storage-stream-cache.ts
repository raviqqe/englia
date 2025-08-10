import { join } from "node:path";
import { Readable, Writable } from "node:stream";
import type { App } from "firebase-admin/app";
import { getStorage, type Storage } from "firebase-admin/storage";
import type { ByteStream } from "../byte-stream.js";
import type { DeletableCache } from "../deletable-cache.js";
import { StreamCache } from "../stream-cache.js";

export class FirebaseStorageStreamCache
  extends StreamCache
  implements DeletableCache
{
  private readonly storage: Storage;
  private readonly directoryName: string;

  public constructor(app: App, directoryName: string) {
    super();

    this.storage = getStorage(app);
    this.directoryName = directoryName;
  }

  public async get(key: string): Promise<ByteStream | undefined> {
    const file = this.getFile(key);

    if (!(await file.exists())[0]) {
      return undefined;
    }

    return Readable.toWeb(file.createReadStream()) as ByteStream;
  }

  public async set(key: string, value: ByteStream): Promise<void> {
    await value.pipeTo(Writable.toWeb(this.getFile(key).createWriteStream()));
  }

  public async delete(key: string): Promise<void> {
    await this.getFile(key).delete();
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
