import { type Kysely } from "kysely";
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
import { type DeletableCache } from "./deletable-cache.js";
import { canonicalizeJson } from "@/domain/utility.js";

const rowType = object({
  key: optional(string()),
  type: optional(string()),
  value: unknown(),
  version: optional(number()),
});

export interface CacheDatabase {
  cache: Output<typeof rowType>;
}

export class PostgresCache<T> extends Cache<T> implements DeletableCache {
  constructor(
    private readonly kysely: Kysely<CacheDatabase>,
    private readonly type: string,
    private readonly version: number,
  ) {
    super();
  }

  public async get(key: string): Promise<T | undefined> {
    const row = await this.getRow(key);

    return row && canonicalizeJson(row.value as T);
  }

  public async set(key: string, value: T): Promise<void> {
    const row = await this.getRow(key);

    if (row?.version && row.version > this.version) {
      return;
    }

    const values = { value, version: this.version };

    await this.kysely
      .insertInto("cache")
      .values({ key, type: this.type, ...values })
      .onConflict((builder) =>
        builder.columns(["type", "key"]).doUpdateSet(values),
      )
      .execute();
  }

  public async delete(key: string): Promise<void> {
    await this.kysely
      .deleteFrom("cache")
      .where("type", "=", this.type)
      .where("key", "=", key)
      .execute();
  }

  private async getRow(
    key: string,
  ): Promise<Output<typeof rowType> | undefined> {
    return parse(
      optional(rowType),
      await this.kysely
        .selectFrom("cache")
        .where("type", "=", this.type)
        .where("key", "=", key)
        .select(["key", "value", "version"])
        .executeTakeFirst(),
    );
  }
}
