"use client";

import { useAsync } from "react-use";
import { WordList } from "../WordList";
import styles from "./page.module.scss";
import { Loading, Title } from "@/app/components";
import { useApplication } from "@/app/hooks";

export const generateStaticParams = (): never[] => [];

interface IProps {
  params: { id: string };
}

export const Page = ({ params: { id } }: IProps): JSX.Element => {
  const application = useApplication();
  const { value: list } = useAsync(
    async () => application?.wordListRepository.find(id),
    [application]
  );

  return (
    <main className={styles.container}>
      <Title>Word Lists {list ? "> " + list.name : null}</Title>
      {list ? <WordList list={list} /> : <Loading />}
    </main>
  );
};
