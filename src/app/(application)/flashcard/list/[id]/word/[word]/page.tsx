import { NextButton } from "./NextButton.jsx";
import { Flashcard } from "@/app/components.js";
import { decodeWordSlug } from "@/app/utilities.js";
import { serverApiClient } from "@/main/edge.js";

export const runtime = "edge";

interface Props {
  params: { word: string };
}

export default async ({ params: { word } }: Props): Promise<JSX.Element> => {
  word = decodeWordSlug(word, "");

  return (
    <>
      <NextButton />
      <Flashcard
        {...await serverApiClient.findSimpleWordDefinition(word)}
        word={word}
      />
    </>
  );
};
