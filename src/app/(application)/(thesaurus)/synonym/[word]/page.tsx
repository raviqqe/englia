import { type Metadata } from "next";
import { WordPage } from "../../WordPage.jsx";
import { ThesaurusWordSet } from "@/app/components/client/ThesaurusWordSet.jsx";
import { redirectToCanonicalForm } from "@/app/utility/server.js";
import { createTitle, decodeParameters } from "@/app/utility.js";

export const runtime = "experimental-edge";

interface Props {
  params: {
    word: string;
  };
}

export const generateMetadata = ({ params }: Props): Metadata => ({
  title: createTitle(`Synonyms of "${decodeParameters(params).word ?? ""}"`),
});

export default async ({ params }: Props): Promise<JSX.Element> => {
  const word = decodeParameters(params).word ?? "";

  await redirectToCanonicalForm("/synonym", word);

  return (
    <WordPage pluralTitle="synonyms" word={word}>
      <ThesaurusWordSet antonyms={false} word={word} />
    </WordPage>
  );
};
