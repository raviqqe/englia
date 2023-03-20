"use client";

import { asyncChunkArray } from "@raviqqe/hidash";
import { shuffle } from "lodash-unified";
import { ReactNode, useEffect, useState } from "react";
import { useAsync, useAsyncRetry } from "react-use";
import styles from "./layout.module.scss";
import {
  Breadcrumb,
  BreadcrumbList,
  Button,
  Loading,
  Title,
} from "@/app/components";
import { Flashcard } from "@/app/components/Flashcard";
import { emptyName } from "@/app/utilities";
import { type SimpleWordDefinition } from "@/domain";
import {
  internalApiClient,
  wordListFinder,
  wordListRepository,
} from "@/main/client";

interface IProps {
  params: { id: string };
  children?: ReactNode;
}

export const Layout = ({ params: { id }, children }: IProps): JSX.Element => {
  const { value: list, loading: loadingList } = useAsync(
    async () => ({
      ...(await wordListFinder.find(id)),
      // TODO Use a use case class?
      words: await asyncChunkArray(wordListRepository.listWords(id)),
    }),
    []
  );
  const [[word, ...restWords], setWords] = useState<string[]>([]);
  const [definitions, setDefinitions] = useState<
    Record<string, SimpleWordDefinition>
  >({});
  const { value: definition, loading: loadingDefinition } =
    useAsyncRetry(async () => {
      if (!word) {
        return null;
      } else if (definitions[word]) {
        return definitions[word];
      }

      const definition = await internalApiClient.defineWord(word);

      setDefinitions((definitions) => ({ ...definitions, [word]: definition }));

      return definition;
    }, [word]);
  const loading = loadingList || loadingDefinition;

  useEffect(() => {
    if (list) {
      setWords(shuffle(list.words));
    }
  }, [list]);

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
          ) : word && definition ? (
            <>
              <Button onClick={() => setWords(restWords)} theme="secondary">
                Next
              </Button>
              <Flashcard word={word} {...definition} />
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
