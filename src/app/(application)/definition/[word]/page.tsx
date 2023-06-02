import { type Metadata } from "next";
import {
  buildCanonicalWordUrl,
  createTitle,
  decodeParameters,
  decodeWordSlug,
  generateWordDefinitionDescription,
} from "@/app/utility.js";
import { wordDefinitionFinder } from "@/main/edge.js";

export interface Props {
  params: {
    word: string;
  };
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const word = decodeParameters(params);
  const definition = await wordDefinitionFinder.find(word);
  const canonicalUrl = buildCanonicalWordUrl(definition);

  return {
    alternates: canonicalUrl ? { canonical: canonicalUrl } : {},
    description: generateWordDefinitionDescription(word, definition),
    title: createTitle(word + " - Definition & Meaning"),
  };
};

export const runtime = "edge";

export default (): null => null;
