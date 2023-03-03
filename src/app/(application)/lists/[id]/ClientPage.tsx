"use client";

import { useAsyncRetry } from "react-use";
import { WordList } from "../WordList.js";
import styles from "./page.module.scss";
import { Loading, Title } from "@/app/components/index.js";
import { useApplication } from "@/app/hooks/index.js";

const breadcrumbSeparator = " ▸ ";

interface IProps {
  params: { id: string };
}

export const Page = ({ params: { id } }: IProps): JSX.Element => {
  const application = useApplication();
  const { value: list, retry } = useAsyncRetry(
    async () => application?.wordListRepository.find(id),
    [application]
  );

  return (
    <main className={styles.container}>
      <Title>Word Lists{list ? breadcrumbSeparator + list.name : null}</Title>
      {list ? <WordList list={list} onChange={retry} /> : <Loading />}
    </main>
  );
};
