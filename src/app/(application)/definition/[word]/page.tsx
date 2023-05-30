import { type Metadata } from "next";
import {
  buildCanonicalWordUrl,
  createTitle,
  decodeWordSlug,
  generateWordDefinitionDescription,
} from "@/app/utility.js";
import { dictionaryService } from "@/main/edge.js";

export interface Props {
  params: {
    word: string;
  };
}

export const generateMetadata = async ({
  params: { word },
}: Props): Promise<Metadata> => {
  word = decodeWordSlug(word, "");
  const definition = await dictionaryService.search(word);
  const canonicalUrl = buildCanonicalWordUrl(definition);

  return {
    alternates: canonicalUrl ? { canonical: canonicalUrl } : {},
    description: generateWordDefinitionDescription(word, definition),
    title: createTitle(word + " - Definition & Meaning"),
  };
};

export const dynamic = "force-static";

export const runtime = "edge";

export default (): null => null;
