"use client";

import styles from "./page.module.scss";
import { Breadcrumb, BreadcrumbList, Loading, Title } from "@/app/components";
import { useAsync } from "react-use";
import {
  internalApiClient,
  wordListFinder,
  wordListRepository,
} from "@/main/client";
import { emptyName } from "@/app/utilities";
import { IProps } from "./page";
import { Flashcard } from "@/app/components/Flashcard";

export const Page = ({ params: { id } }: IProps): JSX.Element => {
  const { value: list } = useAsync(async () => wordListFinder.find(id), []);
  // TODO Add a use case class of word sampling.
  const { value: word } = useAsync(
    async () => (list ? wordListRepository.sampleWord(id) : null),
    [list, id]
  );
  const { value: definition } = useAsync(
    async () => (word ? internalApiClient.defineWord(id) : null),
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
        {word && definition ? (
          <Flashcard
            word={word}
            partOfSpeech={definition.partOfSpeech}
            definition={definition.definition}
          />
        ) : (
          <Loading />
        )}
      </div>
    </main>
  );
};
