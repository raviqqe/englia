import { Server } from "onerpc";
import { etag } from "onerpc/middleware";

export const rpcServer = new Server({ middlewares: [etag()] });
