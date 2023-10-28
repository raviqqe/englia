import { Cache } from "./cache.js";
import { canonicalizeJson } from "@/domain/utility.js";
import { VercelPoolClient, sql } from "@vercel/postgres";

export class PostgresCache<T extends object> extends Cache<T> {
  constructor(
    private readonly pool: VercelPoolClient,
    private readonly table: string,
    private readonly version: number,
  ) {
    super();
  }

  public async get(key: string): Promise<T | null> {
    const { rows } = await sql`SELECT * from ${this.table} where key = ${key};`;

    const document = await this.getDocument(key).get();
    const data = document.data();

    return data && data[versionField] === this.version
      ? canonicalizeJson(data)
      : null;
  }

  public async set(key: string, value: T): Promise<void> {
    if (!key) {
      return;
    }

    const document = this.getDocument(key);
    const version = (await document.get()).data()?.[versionField];

    if (version && version > this.version) {
      return;
    }

    await document.set({ ...value, [versionField]: this.version });
  }
}
