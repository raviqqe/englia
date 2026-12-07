import { expect, it, vi } from "vitest";
import { ServerApiClient } from "./server-api-client.js";

it("sends an access token", async () => {
  vi.spyOn(globalThis, "fetch").mockImplementation(async (input) =>
    new Request(input).headers.get("authorization") === "Bearer token"
      ? Response.json(["foo"])
      : Response.json({ message: "Unauthorized" }, { status: 401 }),
  );

  expect(
    await new ServerApiClient("token", "https://foo.com").listSimilarWords(
      "foo",
    ),
  ).toEqual(["foo"]);
});
