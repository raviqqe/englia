import styles from "./ThesaurusWordPage.module.scss";
import { AiBadge } from "@/app/components/AiBadge.jsx";
import { Title } from "@/app/components/Title.jsx";
import { WordNotFoundMessage } from "@/app/components/WordNotFoundMessage.jsx";
import { wordExistenceChecker } from "@/main/edge.js";
import { capitalize } from "lodash-unified";
import { ReactNode } from "react";

interface Props {
  word: string;
  plural: string;
  children: ReactNode;
}

export const ThesaurusWordPage = async ({
  word,
  plural,
  children,
}: Props): Promise<JSX.Element> => {
  return (
    <div className={styles.container}>
      <Title badge={<AiBadge />}>
        {capitalize(plural)} of "{word}"
      </Title>
      {(await wordExistenceChecker.check(word)) ? (
        children
      ) : (
        <WordNotFoundMessage word={word} />
      )}
    </div>
  );
};
