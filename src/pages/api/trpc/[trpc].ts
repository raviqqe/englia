import { createNextApiHandler } from "@trpc/server/adapters/next/index";
import { createContext } from "./context";
import { router } from "./router";

export default createNextApiHandler({ createContext, router });
