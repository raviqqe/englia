import { type Metadata } from "next";
import { SynonymSet } from "@/app/components/client/SynonymSet.jsx";
import { WordPage } from "../../WordPage.jsx";
import { redirectToCanonicalForm } from "@/app/utility/server.js";
import { createTitle, decodeParameters } from "@/app/utility.js";

export const runtime = "edge";

interface Props {
  params: {
    word: string;
  };
}

export const generateMetadata = ({ params }: Props): Metadata => ({
  title: createTitle(`Antonyms of "${decodeParameters(params).word ?? ""}"`),
});

export default async ({ params }: Props): Promise<JSX.Element> => {
  const word = decodeParameters(params).word ?? "";

  await redirectToCanonicalForm("/antonym", word);

  return (
    <WordPage pluralTitle="Antonyms" word={word}>
      <SynonymSet antonyms word={word} />
    </WordPage>
  );
};
