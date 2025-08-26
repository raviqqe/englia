import { Server } from "onerpc";
import { etag } from "onerpc/middleware";

const middlewares = [etag()];

export const rpcServer = new Server({ middlewares });

export const browserOnlyRpcServer = new Server({
  middlewares: [(request, handle) => handle(request), etag()],
});
