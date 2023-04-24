import { NextButton } from "./NextButton.jsx";
import { Flashcard } from "@/app/components.js";
import { decodeWordSlug } from "@/app/utilities.js";
import { simpleWordDefinitionFinder } from "@/main/server.js";

interface Props {
  params: { word: string };
}

export default async ({ params: { word } }: Props): Promise<JSX.Element> => {
  word = decodeWordSlug(word, "");

  return (
    <>
      <NextButton />
      <Flashcard
        {...await simpleWordDefinitionFinder.search(word)}
        word={word}
      />
    </>
  );
};
