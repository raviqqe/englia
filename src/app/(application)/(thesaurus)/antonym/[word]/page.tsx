import { type Metadata } from "next";
import { NotFound } from "../../NotFound.jsx";
import { WordPage } from "../../WordPage.jsx";
import { ThesaurusWordSet } from "@/app/components/client/ThesaurusWordSet.jsx";
import { redirectToCanonicalForm } from "@/app/utility/server.js";
import { createTitle, decodeParameters } from "@/app/utility.js";
import { wordExistenceChecker } from "@/main/edge/word-existence-checker.js";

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

  // TODO Use the `notFound` function when it is fixed.
  if (!(await wordExistenceChecker.check(word))) {
    return <NotFound />;
  }

  await redirectToCanonicalForm("/antonym", word);

  return (
    <WordPage pluralTitle="Antonyms" word={word}>
      <ThesaurusWordSet antonyms word={word} />
    </WordPage>
  );
};
