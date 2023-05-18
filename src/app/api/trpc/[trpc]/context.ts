import { httpRequestAuthorizer } from "@/main/server.js";

export interface Context {
  userId: string | null;
}

export const createContext = async ({
  req,
}: {
  req: Request;
}): Promise<Context> => {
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
