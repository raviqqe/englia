import { NextButton } from "./NextButton";
import { Flashcard } from "@/app/components";
import { decodeWordSlug } from "@/app/utilities";
import { simpleWordDefinitionSearcher } from "@/main/server";

interface Props {
  params: { word: string };
}

export default async ({ params: { word } }: Props): Promise<JSX.Element> => {
  word = decodeWordSlug(word, "");

  return (
    <>
      <NextButton />
      <Flashcard
        {...await simpleWordDefinitionSearcher.search(word)}
        word={word}
      />
    </>
  );
};
