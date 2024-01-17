import { type Metadata } from "next";
import { redirectToCanonicalForm } from "@/app/utility/server.js";
import {
  buildCanonicalWordUrl,
  createTitle,
  decodeParameters,
  generateWordDefinitionDescription,
} from "@/app/utility.js";
import { wordDefinitionFinder } from "@/main/edge/word-definition-finder.js";

export interface Props {
  params: {
    word: string;
  };
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const word = decodeParameters(params).word ?? "";
  const definition = await wordDefinitionFinder.find(word);
  const canonicalUrl = buildCanonicalWordUrl(definition);

  return {
    alternates: canonicalUrl ? { canonical: canonicalUrl } : {},
    description: generateWordDefinitionDescription(word, definition),
    title: createTitle(word + " - Definition & Meaning"),
  };
};

export const runtime = "experimental-edge";

export const dynamic = "force-static";

export default async ({ params }: Props): Promise<null> => {
  const word = decodeParameters(params).word ?? "";

  await redirectToCanonicalForm("/definition", word);

  return null;
};
