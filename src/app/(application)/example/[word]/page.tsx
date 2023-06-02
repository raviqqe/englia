import { type Metadata } from "next";
import { redirect } from "next/navigation.js";
import { ExampleList } from "./ExampleList.jsx";
import { createTitle, decodeParameters } from "@/app/utility.js";
import { normalizeText } from "@/domain.js";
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

export const generateMetadata = ({ params }: Props): Metadata => ({
  title: createTitle(`Examples of "${decodeParameters(params).word ?? ""}"`),
});

export default async ({
  params,
  searchParams,
}: Props): Promise<JSX.Element> => {
  const word = normalizeText(decodeParameters(params).word ?? "");
  const canonicalForm = await canonicalFormFinder.find(word);

  if (canonicalForm && word !== canonicalForm) {
    redirect(
      `/example/${canonicalForm}?${new URLSearchParams(
        searchParams
      ).toString()}`
    );
  }

  return (
    <ExampleList
      description={searchParams?.description}
      partOfSpeech={searchParams?.partOfSpeech}
      word={word}
    />
  );
};
