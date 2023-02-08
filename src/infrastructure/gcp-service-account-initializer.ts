import { existsSync } from "fs";
import { writeFile } from "fs/promises";

export class GcpServiceAccountInitializer {
  public async initialize(pathName: string, jsonName: string): Promise<void> {
    const path = process.env[pathName];
    const json = process.env[jsonName];

    if (!path || !json) {
      return;
    } else if (existsSync(path)) {
      return;
    }

    await writeFile(path, json, "utf-8");
  }
}
