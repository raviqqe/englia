import { z } from "zod";
import { loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { type SimpleWordDefinition } from "@/domain";
import { simpleWordDefinitionFinder } from "@/main/server";

export const findSimpleWordDefinition = t.procedure
  .use(loggingMiddleware)
  .input(z.string())
  .query(
    ({ input }): Promise<SimpleWordDefinition> =>
      simpleWordDefinitionFinder.search(input)
  );
