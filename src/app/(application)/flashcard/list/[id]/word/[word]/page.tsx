import { notFound } from "next/navigation.js";
import { NextButton } from "./NextButton.jsx";
import { Flashcard } from "@/app/components/Flashcard.jsx";
import { decodeParameters } from "@/app/utility.js";
import { simpleWordDefinitionFinder } from "@/main/edge/simple-word-definition-finder.js";

export const runtime = "experimental-edge";

interface Props {
  params: { word: string };
}

export default async ({ params }: Props): Promise<JSX.Element> => {
  const word = decodeParameters(params).word ?? "";
  const definition = await simpleWordDefinitionFinder.find(word);

  if (!definition) {
    notFound();
  }

  return (
    <>
      <NextButton />
      <Flashcard {...definition} word={word} />
    </>
  );
};
