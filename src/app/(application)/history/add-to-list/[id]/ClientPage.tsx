"use client";

import styles from "./page.module.scss";
import { ButtonGroup, CancelButton, Title } from "@/app/components";
import { SearchHistory } from "@/app/components/client";
import { wordListRepository } from "@/main/client";
import { useState } from "react";

interface Props {
  params: {
    id: string;
  };
}

export const Page = ({ params: { id } }: Props): JSX.Element => {
  const [words] = useState([]);

  // TODO Add words.

  return (
    <main className={styles.container}>
      <Title>Search History</Title>
      <ButtonGroup>
        <CancelButton
          onClick={async () =>
            Promise.all(
              words.map((word) => wordListRepository.createWord(id, word))
            )
          }
        />
      </ButtonGroup>
      <SearchHistory />
    </main>
  );
};
