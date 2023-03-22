import { NextButton } from "./NextButton";
import { Flashcard } from "@/app/components";
import { decodeWordSlug } from "@/app/utilities";
import { wordSearcher } from "@/main/server";

interface Props {
  params: { word: string };
}

export default async ({ params: { word } }: Props): Promise<JSX.Element> => {
  word = decodeWordSlug(word, "");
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

  return (
    <>
      <NextButton />
      <Flashcard
        definition={partOfSpeechDefinition.description}
        partOfSpeech={partOfSpeech.partOfSpeech}
        word={word}
      />
    </>
  );
};
