import { Cache } from "./cache.js";
import { canonicalizeJson } from "@/domain/utility.js";
import { sql } from "@vercel/postgres";

export class PostgresCache<T extends object> extends Cache<T> {
  constructor(
    private readonly table: string,
    private readonly version: number,
  ) {
    super();
  }

  public async get(key: string): Promise<T | null> {
    const {
      rows: [row],
    } = await sql`SELECT * from ${this.table} where key = ${key};`;

    return row ? canonicalizeJson(row.document) : null;
  }

  public async set(key: string, value: T): Promise<void> {
    const document = this.getDocument(key);
    const version = (await document.get()).data()?.[versionField];
    await sql`INSERT INTO ${this.table} where key = ${key};`;
    if (version && version > this.version) {
      return;
    }

    await document.set({ ...value, [versionField]: this.version });
  }
}
