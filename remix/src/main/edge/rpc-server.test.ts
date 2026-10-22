import type { Server } from "onerpc";
import { describe, expect, it, vi } from "vitest";
import { browserOnlyRpcServer, rpcServer } from "./rpc-server.js";

vi.mock("~/environment.js", () => ({ apiAccessToken: "token" }));

const handle = (server: Server, headers: HeadersInit): Promise<Response> =>
  server.query(
    (input) => input,
    (output) => output,
    () => null,
  )(new Request("https://foo.com/api/foo", { headers }));

for (const [name, server] of [
  ["RPC server", rpcServer],
  ["browser-only RPC server", browserOnlyRpcServer],
] as const) {
  describe(name, () => {
    it("accepts a request with an access token", async () => {
      expect(
        (await handle(server, { authorization: "Bearer token" })).status,
      ).toBe(200);
    });

    it("varies a response by access tokens", async () => {
      expect(
        (await handle(server, { authorization: "Bearer token" })).headers.get(
          "vary",
        ),
      ).toBe("authorization");
    });

    it("varies a streaming response by access tokens", async () => {
      expect(
        (
          await server.queryStream(
            (input) => input,
            (output) => output,
            async function* () {
              yield null;
            },
          )(
            new Request("https://foo.com/api/foo", {
              headers: { authorization: "Bearer token" },
            }),
          )
        ).headers.get("vary"),
      ).toBe("authorization");
    });

    it("accepts a request with a lowercase scheme", async () => {
      expect(
        (await handle(server, { authorization: "bearer token" })).status,
      ).toBe(200);
    });

    it("accepts a request with extra whitespace", async () => {
      expect(
        (await handle(server, { authorization: " Bearer \t token " })).status,
      ).toBe(200);
    });

    it("rejects a request without any access token", async () => {
      expect((await handle(server, {})).status).toBe(401);
    });

    it("rejects a request with a scheme but no access token", async () => {
      expect((await handle(server, { authorization: "Bearer " })).status).toBe(
        401,
      );
    });

    it("rejects a request with an invalid access token", async () => {
      expect(
        (await handle(server, { authorization: "Bearer foo" })).status,
      ).toBe(401);
    });

    it("rejects a request with an access token of no scheme", async () => {
      expect((await handle(server, { authorization: "token" })).status).toBe(
        401,
      );
    });

    it("rejects a request with an access token of a different scheme", async () => {
      expect(
        (await handle(server, { authorization: "Basic token" })).status,
      ).toBe(401);
    });

    it("rejects a request with an access token followed by garbage", async () => {
      expect(
        (await handle(server, { authorization: "Bearer token foo" })).status,
      ).toBe(401);
    });
  });
}

describe("browser-only RPC server", () => {
  it("rejects a request from a bot", async () => {
    expect(
      (
        await handle(browserOnlyRpcServer, {
          authorization: "Bearer token",
          "user-agent": "curl/8.0.0",
        })
      ).status,
    ).toBe(418);
  });
});
