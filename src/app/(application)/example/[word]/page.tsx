import { type Metadata } from "next";
import { createTitle } from "@/app/utilities.js";
import { wordExistenceChecker } from "@/main/edge.js";
import { normalizeText } from "@/domain.js";
import { WordNotFoundMessage } from "@/app/components.js";
import { ExampleList } from "./ExampleList.jsx";

export const runtime = "edge";

interface Props {
  params: {
    word: string;
  };
}

export const generateMetadata = ({ params: { word } }: Props): Metadata => ({
  title: createTitle(`Examples of "${word}"`),
});

export default async ({ params: { word } }: Props): Promise<JSX.Element> => {
  word = normalizeText(word);

  return (await wordExistenceChecker.check(word)) ? (
    <ExampleList word={word} />
  ) : (
    <WordNotFoundMessage word={word} />
  );
};
