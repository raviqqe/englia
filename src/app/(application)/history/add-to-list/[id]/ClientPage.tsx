"use client";

import { useCallback } from "react";
import styles from "./page.module.scss";
import { AddIcon, Button, Title, WordPill } from "@/app/components";
import { SearchHistory } from "@/app/components/client";
import { useLinkClick } from "@/app/hooks";
import { wordListRepository } from "@/main/client";

interface Props {
  params: {
    id: string;
  };
}

export const Page = ({ params: { id } }: Props): JSX.Element => {
  const onClick = useLinkClick("/history");
  const renderWord = useCallback(
    (word: string) => (
      <WordPill
        icon={<AddIcon />}
        onClick={() => wordListRepository.createWord(id, word)}
        word={word}
      />
    ),
    [id]
  );

  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <Title>Add to Word List</Title>
        <Button onClick={onClick} theme="secondary">
          Done
        </Button>
      </div>
      <SearchHistory renderWord={renderWord} />
    </main>
  );
};
