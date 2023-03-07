import { httpRequestAuthorizer } from "@/entries/server/http-request-authorizer";
import { type CreateNextContextOptions } from "@trpc/server/adapters/next";

export interface IContext {
  userId: string | null;
}

export const createContext = async ({
  req,
}: CreateNextContextOptions): Promise<IContext> => {
  try {
    return { userId: await httpRequestAuthorizer.authorize(req.headers) };
  } catch {
    return { userId: null };
  }
};
