import { NextButton } from "./NextButton.jsx";
import { Flashcard } from "@/app/components.js";
import { decodeParameters } from "@/app/utility.js";
import { serverApiClient } from "@/main/edge.js";

export const runtime = "edge";

interface Props {
  params: { word: string };
}

export default async ({ params }: Props): Promise<JSX.Element> => {
  const word = decodeParameters(params).word ?? "";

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
