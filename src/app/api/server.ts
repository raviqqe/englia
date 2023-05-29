import { Server } from "onerpc";
import { etag } from "onerpc/middleware";

export const server = new Server({ middlewares: [etag()] });
