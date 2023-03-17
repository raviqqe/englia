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

interface IProps {
  params: { id: string };
}

export const Page = ({ params: { id } }: IProps): JSX.Element => {
  const { value: list } = useAsync(async () => wordListFinder.find(id), []);
  // TODO Add a use case class of word sampling.
  const {
    value: word,
    retry,
    loading,
  } = useAsyncRetry(
    async () => (list ? wordListRepository.sampleWord(id) : null),
    [list, id]
  );
  const { value: definition } = useAsync(
    async () => (word ? internalApiClient.defineWord(word) : null),
    [word]
  );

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
          {word && definition && !loading ? (
            <>
              <Flashcard
                definition={definition.definition}
                partOfSpeech={definition.partOfSpeech}
                word={word}
              />
              <Button theme="secondary" onClick={retry}>
                Next
              </Button>
            </>
          ) : (
            <Loading />
          )}
        </div>
      </div>
    </main>
  );
};
