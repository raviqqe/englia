import { NextButton } from "./NextButton.jsx";
import { Flashcard } from "@/app/components/Flashcard.jsx";
import { decodeParameters } from "@/app/utility.js";
import { simpleWordDefinitionFinder } from "@/main/edge/simple-word-definition-finder.js";

export const runtime = "edge";

interface Props {
  params: { word: string };
}

export default async ({ params }: Props): Promise<JSX.Element> => {
  const word = decodeParameters(params).word ?? "";

  return (
    <>
      <NextButton />
      <Flashcard {...await simpleWordDefinitionFinder.find(word)} word={word} />
    </>
  );
};
