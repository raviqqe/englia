import { type ReactNode } from "react";
import { ListName } from "./ListName.js";
import { WordListProvider } from "./hooks/word-list.js";
import styles from "./layout.module.scss.js";
import { Breadcrumb, BreadcrumbList, Title } from "@/app/components.js";

export const dynamic = "force-static";

interface Props {
  params: { id: string };
  children: ReactNode;
}

export default ({ params: { id }, children }: Props): JSX.Element => (
  <WordListProvider id={id}>
    <main className={styles.container}>
      <Title>
        <BreadcrumbList>
          {[
            <Breadcrumb href="/flashcard" key={0}>
              Flashcards
            </Breadcrumb>,
            <Breadcrumb href={`/flashcard/list/${id}`} key={1}>
              <ListName />
            </Breadcrumb>,
          ]}
        </BreadcrumbList>
      </Title>
      <div className={styles.content}>
        <div className={styles.flashcard}>{children}</div>
      </div>
    </main>
  </WordListProvider>
);
