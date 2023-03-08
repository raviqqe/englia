"use client";

import { useAsyncRetry } from "react-use";
import { WordList } from "../WordList";
import styles from "./page.module.scss";
import { BreadcrumbList, Loading, Title } from "@/app/components";
import { wordListRepository } from "@/entries/client/word-list-repository";

interface IProps {
  params: { id: string };
}

export const Page = ({ params: { id } }: IProps): JSX.Element => {
  const { value: list, retry } = useAsyncRetry(
    async () => wordListRepository.find(id),
    []
  );

  return (
    <main className={styles.container}>
      <Title>
        <BreadcrumbList segments={["Word Lists", list?.name ?? ""]} />
      </Title>
      {list ? <WordList list={list} onRename={retry} /> : <Loading />}
    </main>
  );
};
