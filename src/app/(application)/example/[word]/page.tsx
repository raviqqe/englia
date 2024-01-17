import { type Metadata } from "next";
import { ExampleList } from "./ExampleList.jsx";
import { redirectToCanonicalForm } from "@/app/utility/server.js";
import { createTitle, decodeParameters } from "@/app/utility.js";
import { normalizeText } from "@/domain.js";

export const runtime = "experimental-edge";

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

  await redirectToCanonicalForm("/example", word, searchParams);

  return (
    <ExampleList
      description={searchParams?.description}
      partOfSpeech={searchParams?.partOfSpeech}
      word={word}
    />
  );
};
