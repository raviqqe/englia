import { expect, it, vi } from "vitest";
import { ServerApiClient } from "./server-api-client.js";

it("attaches a bearer token to a request", async () => {
  const requests: Request[] = [];
  vi.spyOn(globalThis, "fetch").mockImplementation(async (request) => {
    requests.push(new Request(request));

    return Response.json(null);
  });

  await new ServerApiClient("https://englia.app", "token").findWordDefinition(
    "foo",
  );

  expect(requests[0]?.headers.get("authorization")).toBe("Bearer token");
});
