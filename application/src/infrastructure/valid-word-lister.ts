import { WordExistenceChecker } from "@/application.js";
import { last } from "@raviqqe/loscore";
import { array, boolean, number, object, parse, string } from "valibot";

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

    const response = await fetch(url, {
      headers: {
        authorization: `Bearer ${this.token}`,
        // eslint-disable-next-line @typescript-eslint/naming-convention
        "content-type": "application/json",
      },
    });
    const body = parse(responseSchema, await response.json());
    const words = body.result
      .map(({ name }) => (last(name.split(":")) ?? "").replace("_", " "))
      .filter(Boolean);

    const words = await Promise.all(
      words.map((word) => this.wordExistenceChecker.check(word)),
    );

    return {
      cursor: body.result_info.cursor || null,
      words: words,
    };
  }
}
