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

// To enable SSG, we do not use the `edge` runtime.
export const runtime = "nodejs";

export default (): null => null;
