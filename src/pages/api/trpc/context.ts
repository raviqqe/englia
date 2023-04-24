// eslint-disable-next-line import/extensions
import { type CreateNextContextOptions } from "@trpc/server/adapters/next";
import { httpRequestAuthorizer } from "@/main/server.js";

export interface Context {
  userId: string | null;
}

export const createContext = async ({
  req,
}: CreateNextContextOptions): Promise<Context> => {
  try {
    return {
      userId: await httpRequestAuthorizer.authorize(
        req.headers.authorization ?? null
      ),
    };
  } catch {
    return { userId: null };
  }
};
