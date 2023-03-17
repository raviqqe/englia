"use client";

import styles from "./page.module.scss";
import { Breadcrumb, BreadcrumbList, Title } from "@/app/components";
import { useAsync } from "react-use";
import { wordListFinder } from "@/main/client";
import { emptyName } from "@/app/utilities";
import { IProps } from "./page";
import { Flashcard } from "@/app/components/Flashcard";

export const Page = ({ params: { id } }: IProps): JSX.Element => {
  const { value: list } = useAsync(async () => wordListFinder.find(id), []);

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
        <Flashcard word="apple" definition="tomato" />
      </div>
    </main>
  );
};
