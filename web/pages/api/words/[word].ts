import { IDefinition } from "@/domain";
import type { NextApiRequest, NextApiResponse } from "next";

// https://github.com/meetDeveloper/freeDictionaryAPI
interface IFreeDictionaryApiDefinition {
  word: string;
  phonetic: string;
  meanings: IFreeDictionaryApiMeaning[];
}

interface IFreeDictionaryApiMeaning {
  partOfSpeech: string;
  definition: string;
  example: string;
}

export default async (
  { query: { word } }: NextApiRequest,
  response: NextApiResponse<IDefinition>
): Promise<void> => {
  const definition = (await (
    await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
  ).json()) as IFreeDictionaryApiDefinition;

  response.json({
    phonetic: definition.phonetic,
    meanings: definition.meanings.map((meaning) => ({
      partOfSpeech: meaning.partOfSpeech,
      description: meaning.definition,
      examples: [meaning.example],
    })),
  });
};
