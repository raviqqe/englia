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

const middlewares = [authorize, etag()];

export const rpcServer = new Server({ middlewares });

export const browserOnlyRpcServer = new Server({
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
