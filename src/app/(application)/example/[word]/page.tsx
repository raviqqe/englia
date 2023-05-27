import { type Metadata } from "next";
import { ExampleList } from "./ExampleList.jsx";
import { createTitle } from "@/app/utilities.js";
import { normalizeText } from "@/domain.js";

export const runtime = "nodejs";

interface Props {
  params: {
    word: string;
  };
  searchParams?: {
    definition?: string;
    partOfSpeech?: string;
  };
}

export const generateMetadata = ({ params: { word } }: Props): Metadata => ({
  title: createTitle(`Examples of "${word}"`),
});

export default ({ params: { word }, searchParams }: Props): JSX.Element => (
  <ExampleList
    definition={searchParams?.definition}
    partOfSpeech={searchParams?.partOfSpeech}
    word={normalizeText(word)}
  />
);
