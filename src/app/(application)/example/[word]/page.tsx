import { type Metadata } from "next";
import { ExampleList } from "./ExampleList.jsx";
import { createTitle, decodeWordSlug } from "@/app/utility.js";
import { normalizeText } from "@/domain.js";
import { redirect } from "next/navigation.js";
import { canonicalFormFinder } from "@/main/edge.js";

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

export default async ({
  params: { word },
  searchParams,
}: Props): Promise<JSX.Element> => {
  word = decodeWordSlug(word);
  const canonicalForm = await canonicalFormFinder.find(word);

  if (word !== canonicalForm) {
    redirect(`/example/${canonicalForm}?${searchParams?.toString() ?? ""}`);
  }

  return (
    <ExampleList
      description={searchParams?.description}
      partOfSpeech={searchParams?.partOfSpeech}
      word={normalizeText(word)}
    />
  );
};
