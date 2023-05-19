import { z } from "zod";
import { loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { simpleWordDefinitionType, type SimpleWordDefinition } from "@/domain";
import { simpleWordDefinitionFinder } from "@/main/server";

export const findSimpleWordDefinition = t.procedure
  .use(loggingMiddleware)
  .input(z.string())
  .output(simpleWordDefinitionType)
  .query(
    ({ input }): Promise<SimpleWordDefinition> =>
      simpleWordDefinitionFinder.find(input)
  );
