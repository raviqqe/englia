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

    it("rejects a request without any access token", async () => {
      expect((await handle(server, {})).status).toBe(401);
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
  });
}

describe("browser-only RPC server", () => {
  it("rejects a request from a bot", async () => {
    expect(
      (
        await handle(browserOnlyRpcServer, {
          authorization: "Bearer token",
          "user-agent": "Googlebot/2.1 (+http://www.google.com/bot.html)",
        })
      ).status,
    ).toBe(418);
  });
});
