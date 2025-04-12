import { isbot } from "isbot";
import { RpcError, Server } from "onerpc";
import { etag } from "onerpc/middleware";

const middlewares = [etag()];

export const rpcServer = new Server({ middlewares });

export const browserOnlyRpcServer = new Server({
  middlewares: [
    (request, handle) => {
      if (isbot(request.headers.get("user-agent"))) {
        throw new RpcError(undefined, { status: 418 });
      }

      return handle(request);
    },
    etag(),
  ],
});
