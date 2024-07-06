import { type Metadata } from "next";
import { redirectToCanonicalForm } from "@/app/utility/server.js";
import {
  buildCanonicalWordUrl,
  createTitle,
  decodeParameters,
  generateWordDefinitionDescription,
} from "@/app/utility.js";
import { wordDefinitionFinder } from "@/main/edge/word-definition-finder.js";
import configuration from "@dictionary/application/configuration";

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const word = decodeParameters(params).word ?? "";
  const definition = await wordDefinitionFinder.find(word);
  const canonicalUrl = buildCanonicalWordUrl(definition);
  const content = {
    description: generateWordDefinitionDescription(word, definition),
    title: createTitle(word + " - Definition & Meaning"),
  };

  return {
    ...content,
    alternates: canonicalUrl ? { canonical: canonicalUrl } : {},
    openGraph: {
      ...content,
      images: [`/api/og/${encodeURIComponent(word)}`],
      siteName: configuration.title,
    },
  };
};

export interface Props {
  params: {
    word: string;
  };
}

export default async ({ params }: Props): Promise<null> => {
  const word = decodeParameters(params).word ?? "";

  await redirectToCanonicalForm("/definition", word);

  return null;
};
