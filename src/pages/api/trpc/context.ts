import { type CreateNextContextOptions } from "@trpc/server/adapters/next";
import {
  initializeServerApplication,
  type IServerApplication,
} from "@/entries/server";

export interface IContext {
  application: IServerApplication;
  userId: string | null;
}

const applicationPromise = initializeServerApplication();

export const createContext = async ({
  req,
}: CreateNextContextOptions): Promise<IContext> => {
  const application = await applicationPromise;

  try {
    return {
      application,
      userId: await application.httpRequestAuthorizer.authorize(req.headers),
    };
  } catch {
    return { application, userId: null };
  }
};
