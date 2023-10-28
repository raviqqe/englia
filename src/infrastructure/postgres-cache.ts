import { Cache } from "./cache.js";
import { canonicalizeJson } from "@/domain/utility.js";
import { sql } from "@vercel/postgres";
import {
  Output,
  array,
  number,
  object,
  optional,
  parse,
  passthrough,
  string,
  unknown,
} from "valibot";

const rowType = passthrough(
  object({
    key: optional(string()),
    value: unknown(),
    version: optional(number()),
  }),
);

const rowArrayType = array(rowType);

export class PostgresCache<T extends object> extends Cache<T> {
  constructor(
    private readonly table: string,
    private readonly version: number,
  ) {
    super();
  }

  public async get(key: string): Promise<T | null> {
    const row = await this.getRow(key);

    return row ? canonicalizeJson(row.value as T) : null;
  }

  public async set(key: string, value: T): Promise<void> {
    const row = await this.getRow(key);

    if (row?.version && row.version > this.version) {
      return;
    }

    await sql`
      INSERT INTO ${this.table} (version, key, value) VALUES
        (${this.version}, ${key}, ${JSON.stringify(value)}::jsonb);
        ON CONFLICT (key) DO
        UPDATE SET
          value = ${JSON.stringify(value)}::jsonb,
          version = ${this.version},
          ;
    `;
  }

  private async getRow(key: string): Promise<Output<typeof rowType> | null> {
    return (
      parse(
        rowArrayType,
        (await sql`SELECT * FROM ${this.table} WHERE key = ${key};`).rows,
      )[0] ?? null
    );
  }
}
