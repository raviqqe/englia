import { createNextApiHandler } from "@trpc/server/adapters/next/index.js";
import { createContext } from "./context.js";
import { router } from "./router.js";

export default createNextApiHandler({ createContext, router });
