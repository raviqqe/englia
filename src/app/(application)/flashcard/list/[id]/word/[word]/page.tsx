import { NextButton } from "./NextButton";
import { Flashcard } from "@/app/components";
import { decodeWordSlug } from "@/app/utilities";
import { serverApiClient } from "@/main/edge";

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
