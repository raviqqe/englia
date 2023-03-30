"use client";

import { useRouter } from "next/navigation";
import styles from "./page.module.scss";
import { AddIcon, Button, Title, WordPill } from "@/app/components";
import { SearchHistory } from "@/app/components/client";
import { wordListRepository } from "@/main/client";

interface Props {
  params: {
    id: string;
  };
}

export const Page = ({ params: { id } }: Props): JSX.Element => {
  const router = useRouter();

  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <Title>Search History</Title>
        <Button onClick={() => router.back()} theme="secondary">
          Done
        </Button>
      </div>
      <SearchHistory
        renderWord={(word) => (
          <WordPill
            icon={<AddIcon />}
            onClick={() => wordListRepository.createWord(id, word)}
            word={word}
          />
        )}
      />
    </main>
  );
};
