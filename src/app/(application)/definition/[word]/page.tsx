import { type Metadata } from "next";
import {
  buildCanonicalWordUrl,
  createTitle,
  decodeParameters,
  generateWordDefinitionDescription,
} from "@/app/utility.js";
import { canonicalFormFinder, wordDefinitionFinder } from "@/main/edge.js";
import { redirect } from "next/navigation.js";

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

export const runtime = "edge";

export default async ({ params }: Props): Promise<null> => {
  const word = decodeParameters(params).word ?? "";
  const canonicalForm = await canonicalFormFinder.find(word);

  if (canonicalForm && word !== canonicalForm) {
    redirect(`/synonym/${canonicalForm}`);
  }

  return null;
};
