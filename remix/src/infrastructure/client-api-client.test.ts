import { expect, it, vi } from "vitest";
import { ClientApiClient } from "./client-api-client.js";

it("sends an access token", async () => {
  vi.spyOn(globalThis, "fetch").mockImplementation(async (input) =>
    new Request(input).headers.get("authorization") === "Bearer token"
      ? Response.json(["foo"])
      : Response.json({ message: "Unauthorized" }, { status: 401 }),
  );

  expect(
    await new ClientApiClient("token", "https://foo.com").suggestWords("foo"),
  ).toEqual(["foo"]);
});
