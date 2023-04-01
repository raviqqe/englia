"use client";

import styles from "./page.module.scss";
import { Breadcrumb, BreadcrumbList, Button, Title } from "@/app/components";
import { useLinkClick } from "@/app/hooks";
import { ListName } from "./ListName";
import { SearchHistory } from "./SearchHistory";

interface Props {
  params: {
    id: string;
  };
}

export const Page = ({ params: { id } }: Props): JSX.Element => {
  const onClick = useLinkClick("/history");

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
                <ListName id={id} />
              </Breadcrumb>,
            ]}
          </BreadcrumbList>
        </Title>
        <Button onClick={onClick}>Done</Button>
      </div>
      <SearchHistory id={id} />
    </main>
  );
};
