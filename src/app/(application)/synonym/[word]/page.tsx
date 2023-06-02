import { type Metadata } from "next";
import { redirect } from "next/navigation.js";
import styles from "./page.module.scss";
import { SynonymSet } from "@/app/components/client.js";
import { AiBadge, Title, WordNotFoundMessage } from "@/app/components.js";
import { createTitle, decodeParameters } from "@/app/utility.js";
import { canonicalFormFinder, wordExistenceChecker } from "@/main/edge.js";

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
  const canonicalForm = await canonicalFormFinder.find(word);

  if (canonicalForm && word !== canonicalForm) {
    redirect(`/synonym/${canonicalForm}`);
  }

  return (
    <div className={styles.container}>
      <Title badge={<AiBadge />}>Synonyms of "{word}"</Title>
      {(await wordExistenceChecker.check(word)) ? (
        <SynonymSet word={word} />
      ) : (
        <WordNotFoundMessage word={word} />
      )}
    </div>
  );
};
