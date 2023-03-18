import { z } from "zod";
import { loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { type SimpleWordDefinition } from "@/domain";
import { wordSearcher } from "@/main/server";

export const defineWord = t.procedure
  .use(loggingMiddleware)
  .input(z.string())
  .output(z.object({ definition: z.string(), partOfSpeech: z.string() }))
  .query(async ({ input: word }): Promise<SimpleWordDefinition> => {
    // TODO Move this logic into a use case class.
    const definition = await wordSearcher.search(word);

    if (!definition) {
      throw new Error("Word definition not found");
    }

    const etymology = definition.etymologies[0];

    if (!etymology) {
      throw new Error("Etymology not found");
    }

    const partOfSpeech = etymology.partsOfSpeech[0];

    if (!partOfSpeech) {
      throw new Error("Part of speech not found");
    }

    const partOfSpeechDefinition = partOfSpeech.definitions[0];

    if (!partOfSpeechDefinition) {
      throw new Error("Part of speech definition not found");
    }

    return {
      definition: partOfSpeechDefinition.description,
      partOfSpeech: partOfSpeech.partOfSpeech,
    };
  });
