import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const basePath = "/tmp/englia";

export class GoogleServiceAccountInitializer {
  public async initialize(name: string): Promise<string | undefined> {
    const path = join(basePath, `${name.toLowerCase()}.json`);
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
