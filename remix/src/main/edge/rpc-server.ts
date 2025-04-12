import { RpcError, Server } from "onerpc";
import { etag } from "onerpc/middleware";
import { isbot } from "isbot";

const middlewares = [etag()];

export const rpcServer = new Server({ middlewares });

export const browserOnlyRpcServer = new Server({
  middlewares: [
    (request, handle) => {
      if (isbot(request.headers.get("user-agent"))) {
        throw new RpcError("Bot not allowed", { status: 418 });
      }

      return handle(request);
    },
    etag(),
  ],
});
