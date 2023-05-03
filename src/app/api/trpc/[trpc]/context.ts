import { httpRequestAuthorizer } from "@/main/server";
import { FetchCreateContextFnOptions } from "@trpc/server/adapters/fetch";

export interface Context {
  userId: string | null;
}

export const createContext = async ({
  req,
}: FetchCreateContextFnOptions): Promise<Context> => {
  try {
    return {
      userId: await httpRequestAuthorizer.authorize(
        req.headers.get("authorization") ?? null
      ),
    };
  } catch {
    return { userId: null };
  }
};
