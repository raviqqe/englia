import { join } from "path";
import { Readable } from "stream";
import { type App } from "firebase-admin/app";
import { getStorage, type Storage } from "firebase-admin/storage";
import { type ErrorReporter } from "../error-reporter";
import { type ByteStream, StreamCache } from "../stream-cache";

export class FirebaseStorageStreamCache extends StreamCache {
  private readonly storage: Storage;

  constructor(
    app: App,
    private readonly errorReporter: ErrorReporter,
    private readonly directoryName: string
  ) {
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

  public set(key: string, value: ByteStream): void {
    this.getFile(key)
      .createWriteStream()
      // eslint-disable-next-line @typescript-eslint/no-misused-promises
      .write(value, async (error) => {
        if (error) {
          await this.errorReporter.report(error);
        }
      });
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
