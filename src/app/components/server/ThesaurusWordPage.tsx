import styles from "./ThesaurusWordPage.module.scss";
import { AiBadge } from "@/app/components/AiBadge.jsx";
import { Title } from "@/app/components/Title.jsx";
import { WordNotFoundMessage } from "@/app/components/WordNotFoundMessage.jsx";
import { SynonymSet } from "@/app/components/client/SynonymSet.jsx";
import { redirectToCanonicalForm } from "@/app/utility/server.js";
import { wordExistenceChecker } from "@/main/edge.js";

interface Props {
  word: string;
  plural: string;
  basePath: string;
}

export const ThesaurusWordPage = async ({
  word,
  plural,
  basePath,
}: Props): Promise<JSX.Element> => {
  await redirectToCanonicalForm(basePath, word);

  return (
    <div className={styles.container}>
      <Title badge={<AiBadge />}>
        {plural} of "{word}"
      </Title>
      {(await wordExistenceChecker.check(word)) ? (
        <SynonymSet word={word} />
      ) : (
        <WordNotFoundMessage word={word} />
      )}
    </div>
  );
};
