import { type Metadata } from "next";
import { SynonymSet } from "@/app/components/client.js";
import { ThesaurusWordPage } from "@/app/components/server/ThesaurusWordPage.jsx";
import { redirectToCanonicalForm } from "@/app/utility/server.js";
import { createTitle, decodeParameters } from "@/app/utility.js";

export const runtime = "edge";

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
    <ThesaurusWordPage pluralTitle="synonyms" word={word}>
      <SynonymSet antonyms={false} word={word} />
    </ThesaurusWordPage>
  );
};
