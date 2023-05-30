import { type Metadata } from "next";
import { ExampleList } from "./ExampleList.jsx";
import { createTitle, decodeWordSlug } from "@/app/utility.js";
import { normalizeText } from "@/domain.js";

export const runtime = "edge";

interface Props {
  params: {
    word: string;
  };
  searchParams?: {
    description?: string;
    partOfSpeech?: string;
  };
}

export const generateMetadata = ({ params: { word } }: Props): Metadata => ({
  title: createTitle(`Examples of "${decodeWordSlug(word)}"`),
});

export default ({ params: { word }, searchParams }: Props): JSX.Element => (
  <ExampleList
    description={searchParams?.description}
    partOfSpeech={searchParams?.partOfSpeech}
    word={normalizeText(decodeWordSlug(word))}
  />
);
