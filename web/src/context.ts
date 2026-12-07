import { createContext } from "react-router";

export const cloudflareContext = createContext<{
  ctx: ExecutionContext;
  env: Env;
}>();
