import { existsSync } from "fs";
import { writeFile } from "fs/promises";

export class GoogleServiceAccountInitializer {
  public async initialize(pathName: string, jsonName: string): Promise<void> {
    const path = process.env[pathName];
    const json = process.env[jsonName];

    if (!path || !json || existsSync(path)) {
      return;
    }

    await writeFile(path, json);
  }
}
