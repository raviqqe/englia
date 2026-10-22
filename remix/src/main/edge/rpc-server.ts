import { isbot } from "isbot";
import { RpcError, Server } from "onerpc";
import { etag, type MiddlewareFunction } from "onerpc/middleware";
import { apiAccessToken } from "~/environment.js";

const authorize: MiddlewareFunction = (request, handle) => {
  if (
    request.headers
      .get("authorization")
      ?.trim()
      .match(/^bearer\s+(\S+)$/i)?.[1] !== apiAccessToken
  ) {
    throw new RpcError(undefined, { status: 401 });
  }

  return handle(request);
};

// Stop shared caches from serving responses to unauthorized requests.
const headers = { vary: "authorization" };

const middlewares = [authorize, etag()];

export const rpcServer = new Server({ headers, middlewares });

export const browserOnlyRpcServer = new Server({
  headers,
  middlewares: [
    authorize,
    (request, handle) => {
      if (isbot(request.headers.get("user-agent"))) {
        throw new RpcError(undefined, { status: 418 });
      }

      return handle(request);
    },
    etag(),
  ],
});
