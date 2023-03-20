"use client";

import { asyncChunkArray } from "@raviqqe/hidash";
import { shuffle } from "lodash-unified";
import { useRouter } from "next/navigation";
import { type ReactNode, Suspense, useEffect } from "react";
import { useAsync, useSessionStorage } from "react-use";
import styles from "./layout.module.scss";
import {
  Breadcrumb,
  BreadcrumbList,
  Button,
  Loading,
  Title,
} from "@/app/components";
import { emptyName } from "@/app/utilities";
import { wordListFinder, wordListRepository } from "@/main/client";

interface Props {
  params: { id: string };
  children?: ReactNode;
}

export const Layout = ({ params: { id }, children }: Props): JSX.Element => {
  const router = useRouter();
  const { value: list } = useAsync(() => wordListFinder.find(id), [id]);
  const { value: allWords, loading } = useAsync(
    () => asyncChunkArray(wordListRepository.listWords(id)),
    [id]
  );

  const [words, setWords] = useSessionStorage<string[]>(id, []);
  const [word, ...restWords] = words;

  useEffect(() => {
    if (!words.length) {
      setWords(shuffle(allWords));
    }
  }, [allWords]);

  useEffect(() => {
    if (word) {
      router.push(`/flashcard/list/${id}/word/${encodeURIComponent(word)}`);
    }
  }, [router, id, word]);

  return (
    <main className={styles.container}>
      <Title>
        <BreadcrumbList>
          {[
            <Breadcrumb href="/flashcard" key={0}>
              Flashcards
            </Breadcrumb>,
            <Breadcrumb href={`/flashcard/list/${id}`} key={1}>
              {list?.name ?? emptyName}
            </Breadcrumb>,
          ]}
        </BreadcrumbList>
      </Title>
      <div className={styles.content}>
        <div className={styles.flashcard}>
          {loading ? (
            <Loading />
          ) : word ? (
            <>
              <Button onClick={() => setWords(restWords)} theme="secondary">
                Next
              </Button>
              <Suspense fallback={<Loading />}>{children}</Suspense>
            </>
          ) : (
            <>
              <Button
                onClick={() => {
                  if (list) {
                    setWords(shuffle(allWords));
                  }
                }}
                theme="secondary"
              >
                Retry
              </Button>
              <p className={styles.message}>
                You went through all words in this list! 🎉
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
};
