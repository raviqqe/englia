"use client";

import { useCallback } from "react";
import styles from "./page.module.scss";
import { Button, Title } from "@/app/components";
import { SearchHistory } from "@/app/components/client";
import { useLinkClick } from "@/app/hooks";
import { WordPill } from "./WordPill";

interface Props {
  params: {
    id: string;
  };
}

export const Page = ({ params: { id } }: Props): JSX.Element => {
  const onClick = useLinkClick("/history");
  const renderWord = useCallback(
    (word: string) => <WordPill listId={id} word={word} />,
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
