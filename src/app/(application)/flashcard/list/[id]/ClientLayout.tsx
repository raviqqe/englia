"use client";

import { asyncChunkArray } from "@raviqqe/hidash";
import { shuffle } from "lodash-unified";
import { useRouter } from "next/navigation";
import { type ReactNode, Suspense, useEffect, useState } from "react";
import { useAsync } from "react-use";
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

interface IProps {
  params: { id: string };
  children?: ReactNode;
}

export const Layout = ({ params: { id }, children }: IProps): JSX.Element => {
  const router = useRouter();
  const { value: list, loading } = useAsync(
    async () => ({
      ...(await wordListFinder.find(id)),
      // TODO Use a use case class?
      words: await asyncChunkArray(wordListRepository.listWords(id)),
    }),
    []
  );
  const [[word, ...restWords], setWords] = useState<string[]>([]);

  useEffect(() => {
    if (list) {
      setWords(shuffle(list.words));
    }
  }, [list]);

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
                    setWords(shuffle(list.words));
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
