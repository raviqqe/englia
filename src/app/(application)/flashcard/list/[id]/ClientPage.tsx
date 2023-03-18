"use client";

import { useAsync, useAsyncRetry } from "react-use";
import styles from "./page.module.scss";
import {
  Breadcrumb,
  BreadcrumbList,
  Button,
  Loading,
  Title,
} from "@/app/components";
import { Flashcard } from "@/app/components/Flashcard";
import { emptyName } from "@/app/utilities";
import {
  internalApiClient,
  wordListFinder,
  wordListRepository,
} from "@/main/client";
import { asyncChunkArray } from "@raviqqe/hidash";
import { shuffle } from "lodash-unified";
import { useEffect, useState } from "react";
import { type SimpleWordDefinition } from "@/domain";

interface IProps {
  params: { id: string };
}

export const Page = ({ params: { id } }: IProps): JSX.Element => {
  const { value: list, loading: loadingAllWords } = useAsync(
    async () => ({
      ...(await wordListFinder.find(id)),
      // TODO Use a use case class?
      words: await asyncChunkArray(wordListRepository.listWords(id)),
    }),
    []
  );
  const [words, setWords] = useState<string[]>([]);
  const [definitions, setDefinitions] = useState<
    Record<string, SimpleWordDefinition>
  >({});
  const { value: definition, loading: loadingDefinition } =
    useAsyncRetry(async () => {
      const word = words[0];

      if (!word) {
        return null;
      } else if (definitions[word]) {
        return definitions[word];
      }

      const definition = await internalApiClient.defineWord(word);

      setDefinitions((definitions) => ({ ...definitions, [word]: definition }));

      return definition;
    }, [words[0]]);
  const loading = loadingAllWords || loadingDefinition;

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
          ) : words[0] && definition ? (
            <>
              <Flashcard word={words[0]} {...definition} />
              <Button
                onClick={() => setWords(words.slice(1))}
                theme="secondary"
              >
                Next
              </Button>
            </>
          ) : (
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
          )}
        </div>
      </div>
    </main>
  );
};
