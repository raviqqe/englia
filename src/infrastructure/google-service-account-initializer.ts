import { existsSync } from "fs";
import { mkdir, writeFile } from "fs/promises";
import { join } from "path";

const basePath = "/tmp/infini-dict";

export class GoogleServiceAccountInitializer {
  public async initialize(name: string): Promise<string | undefined> {
    const path = join(basePath, name.toLowerCase() + ".json");
    const json = process.env[name];

    if (!json) {
      return undefined;
    } else if (!existsSync(path)) {
      await mkdir(basePath, { recursive: true });
      await writeFile(path, json);
    }

    return path;
  }
}
