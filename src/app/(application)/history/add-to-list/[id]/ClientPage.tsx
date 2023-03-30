"use client";

import { useCallback } from "react";
import { WordPill } from "./WordPill";
import styles from "./page.module.scss";
import { Breadcrumb, BreadcrumbList, Button, Title } from "@/app/components";
import { SearchHistory } from "@/app/components/client";
import { useLinkClick } from "@/app/hooks";
import { useAsync } from "react-use";
import { wordListFinder } from "@/main/client";
import { emptyName } from "@/app/utilities";

interface Props {
  params: {
    id: string;
  };
}

export const Page = ({ params: { id } }: Props): JSX.Element => {
  const { value: list } = useAsync(async () => wordListFinder.find(id), []);
  const onClick = useLinkClick("/history");
  const renderWord = useCallback(
    (word: string) => <WordPill listId={id} word={word} />,
    [id]
  );

  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <Title>
          <BreadcrumbList>
            {[
              <Breadcrumb href="/history" key={0}>
                Add to Word List
              </Breadcrumb>,
              <Breadcrumb href={`/history/add-to-list/${id}`} key={1}>
                {list?.name ?? emptyName}
              </Breadcrumb>,
            ]}
          </BreadcrumbList>
        </Title>
        <Button onClick={onClick} theme="secondary">
          Done
        </Button>
      </div>
      <SearchHistory renderWord={renderWord} />
    </main>
  );
};
