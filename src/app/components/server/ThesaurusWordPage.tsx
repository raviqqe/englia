import { capitalize } from "lodash-unified";
import { type ReactNode } from "react";
import styles from "./ThesaurusWordPage.module.scss";
import { AiBadge } from "@/app/components/AiBadge.jsx";
import { Title } from "@/app/components/Title.jsx";
import { WordNotFoundMessage } from "@/app/components/WordNotFoundMessage.jsx";
import { wordExistenceChecker } from "@/main/edge.js";

interface Props {
  word: string;
  pluralTitle: string;
  children: ReactNode;
}

export const ThesaurusWordPage = async ({
  word,
  pluralTitle: plural,
  children,
}: Props): Promise<JSX.Element> => (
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
