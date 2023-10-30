"use client";

import { useAsyncRetry } from "react-use";
import styles from "./page.module.scss";
import { WordList } from "@/app/components/client/WordList.jsx";
import {
  Breadcrumb,
  BreadcrumbList,
  Loading,
  Title,
} from "@/app/components.js";
import { useFake } from "@/app/hooks.js";
import { emptyName } from "@/app/utility.js";
import configuration from "@/configuration.json";
import { wordListFinder } from "@/main/client/word-list-finder.js";

const fakeList = {
  id: "",
  name: configuration.fake.listName,
  time: new Date(),
};

interface Props {
  params: { id: string };
}

export const Page = ({ params: { id } }: Props): JSX.Element => {
  const { value, retry } = useAsyncRetry(
    async () => wordListFinder.find(id),
    [],
  );
  const fake = useFake();
  const list = fake ? fakeList : value;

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
