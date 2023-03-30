"use client";

import styles from "./page.module.scss";
import { AddIcon, Button, Title } from "@/app/components";
import { WordPill } from "@/app/components";
import { SearchHistory } from "@/app/components/client";
import { wordListRepository } from "@/main/client";
import { useRouter } from "next/navigation";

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
        <Button theme="secondary" onClick={() => router.back()}>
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
