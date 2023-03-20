"use client";

import { type ReactNode } from "react";
import { useWordList } from "./hooks/word-list";
import styles from "./layout.module.scss";
import { Breadcrumb, BreadcrumbList, Title } from "@/app/components";
import { emptyName } from "@/app/utilities";

interface Props {
  params: { id: string };
  children?: ReactNode;
}

export const Layout = ({ params: { id }, children }: Props): JSX.Element => {
  const { list } = useWordList();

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
        <div className={styles.flashcard}>{children}</div>
      </div>
    </main>
  );
};
