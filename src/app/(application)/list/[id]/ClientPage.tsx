"use client";

import { useAsyncRetry } from "react-use";
import { WordList } from "../WordList";
import styles from "./page.module.scss";
import { BreadcrumbList, Loading, Title } from "@/app/components";
import { useApplication } from "@/app/hooks";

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
      <Title>
        <BreadcrumbList segments={["Word Lists", list?.name ?? ""]} />
      </Title>
      {list ? <WordList list={list} onRename={retry} /> : <Loading />}
    </main>
  );
};
