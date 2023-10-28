import { Kysely } from "kysely";
import {
  type Output,
  number,
  object,
  optional,
  parse,
  string,
  unknown,
} from "valibot";
import { Cache } from "./cache.js";
import { canonicalizeJson } from "@/domain/utility.js";

const rowType = object({
  key: optional(string()),
  value: unknown(),
  version: optional(number()),
});

interface CacheTable {
  key?: string;
  value?: unknown;
  version?: number;
}

export interface CacheDatabase {
  word_definitions: CacheTable;
}

export class PostgresCache<T extends object> extends Cache<T> {
  constructor(
    private readonly kysely: Kysely<CacheDatabase>,
    private readonly table: keyof CacheDatabase,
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

    const values = { value, version: this.version };

    await this.kysely
      .insertInto(this.table)
      .values({ key, ...values })
      .onConflict((builder) => builder.column("key").doUpdateSet(values))
      .execute();
  }

  private async getRow(key: string): Promise<Output<typeof rowType> | null> {
    return (
      parse(
        optional(rowType),
        await this.kysely
          .selectFrom(this.table)
          .where("key", "=", key)
          .executeTakeFirst(),
      ) ?? null
    );
  }
}
