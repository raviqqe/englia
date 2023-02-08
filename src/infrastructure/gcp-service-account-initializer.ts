import { existsSync } from "fs";
import { writeFile } from "fs/promises";

export class GcpServiceAccountInitializer {
  public async initialize(name: string): Promise<void> {
    const path = process.env.GOOGLE_APPLICATION_CREDENTIALS;
    const json = process.env[name];

    if (!path || !json) {
      return;
    } else if (existsSync(path)) {
      return;
    }

    await writeFile(path, json, "utf-8");
  }
}
