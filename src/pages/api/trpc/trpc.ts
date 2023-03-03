import { initTRPC } from "@trpc/server";
import type { IContext } from "./context.js";

export const t = initTRPC.context<IContext>().create();
