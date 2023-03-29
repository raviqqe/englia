import { type Metadata } from "next";
import {
  buildCanonicalWordUrl,
  createTitle,
  decodeWordSlug,
  generateWordDefinitionDescription,
} from "@/app/utilities";
import { wordSearcher } from "@/main/server";

export const dynamic = "force-static";

export interface Props {
  params: {
    word: string;
  };
}

export const generateMetadata = async ({
  params: { word },
}: Props): Promise<Metadata> => {
  word = decodeWordSlug(word, "");
  const definition = await wordSearcher.search(word);
  const canonicalUrl = buildCanonicalWordUrl(word, definition);

  return {
    alternates: canonicalUrl ? { canonical: canonicalUrl } : {},
    description: generateWordDefinitionDescription(word, definition),
    title: createTitle(word + " - Definition, Pronunciation, and Examples"),
  };
};

export default (): null => null;
