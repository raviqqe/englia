import { Server } from "onerpc";
import { etag } from "onerpc/middleware";

const middlewares = [etag()];

export const rpcServer = new Server({ middlewares });

export const browserOnlyRpcServer = new Server({
  middlewares: [
    (request, handle) => {
      // TODO Detect and reject bots.
      // Somehow, our own clients also get recognized as bots.
      // if (isbot(request.headers.get("user-agent"))) {
      //   throw new RpcError(undefined, { status: 418 });
      // }

      return handle(request);
    },
    etag(),
  ],
});
