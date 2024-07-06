import { type JsonHttpClient } from "@dictionary/http";
import { last } from "@raviqqe/loscore";
import { array, boolean, number, object, parse, string } from "valibot";
import { type WordExistenceChecker } from "@/application.js";
import asyncPool from "tiny-async-pool";
import { toArray } from "@raviqqe/loscore/async";

const concurrency = 20;

const responseSchema = object({
  errors: array(object({})),
  messages: array(object({})),
  result: array(object({ name: string() })),
  // eslint-disable-next-line @typescript-eslint/naming-convention
  result_info: object({
    count: number(),
    cursor: string(),
  }),
  success: boolean(),
});

export class ValidWordLister {
  constructor(
    private readonly jsonHttpClient: JsonHttpClient,
    private readonly wordExistenceChecker: WordExistenceChecker,
    private readonly accountId: string,
    private readonly token: string,
    private readonly namespaceId: string,
  ) {}

  public async list(
    cursor?: string,
  ): Promise<{ cursor: string | null; words: string[] }> {
    const url = new URL(
      `https://api.cloudflare.com/client/v4/accounts/${this.accountId}/storage/kv/namespaces/${this.namespaceId}/keys`,
    );

    url.searchParams.set("cursor", cursor ?? "");
    url.searchParams.set("prefix", "word-definitions:v1:");
    url.searchParams.set("limit", "1000");

    const body = parse(
      responseSchema,
      await this.jsonHttpClient.fetch(url.toString(), {
        headers: {
          authorization: `Bearer ${this.token}`,
          // eslint-disable-next-line @typescript-eslint/naming-convention
          "content-type": "application/json",
        },
      }),
    );

    return {
      cursor: body.result_info.cursor || null,
      words: (
        await toArray(
          asyncPool(
            concurrency,
            body.result
              .map(({ name }) =>
                (last(name.split(":")) ?? "").replace("_", " "),
              )
              .filter(Boolean),
            async (word) =>
              (await this.wordExistenceChecker.check(word)) ? word : null,
          ),
        )
      ).filter((word) => typeof word === "string"),
    };
  }
}
