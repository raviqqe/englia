"use client";

import { useAsyncRetry } from "react-use";
import { WordList } from "../WordList";
import styles from "./page.module.scss";
import { Breadcrumb, BreadcrumbList, Loading, Title } from "@/app/components";
import { wordListFinder } from "@/main/client";
import { emptyName } from "@/app/utilities";

interface IProps {
  params: { id: string };
}

export const Page = ({ params: { id } }: IProps): JSX.Element => {
  const { value: list, retry } = useAsyncRetry(
    async () => wordListFinder.find(id),
    []
  );

  return (
    <main className={styles.container}>
      <Title>
        <BreadcrumbList>
          {[
            <Breadcrumb href="/list" key={0}>
              Word Lists
            </Breadcrumb>,
            <Breadcrumb href={`/list/${id}`} key={1}>
              {list?.name ?? emptyName}
            </Breadcrumb>,
          ]}
        </BreadcrumbList>
      </Title>
      {list ? <WordList list={list} onRename={retry} /> : <Loading />}
    </main>
  );
};
