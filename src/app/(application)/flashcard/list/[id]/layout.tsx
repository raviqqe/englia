import { type ReactNode } from "react";
import { ListBreadcrumb } from "./ListBreadcrumb";
import { WordListProvider } from "./hooks/word-list";
import styles from "./layout.module.scss";
import { Breadcrumb, BreadcrumbList, Title } from "@/app/components";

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
            <ListBreadcrumb id={id} key={1} />,
          ]}
        </BreadcrumbList>
      </Title>
      <div className={styles.content}>
        <div className={styles.flashcard}>{children}</div>
      </div>
    </main>
  </WordListProvider>
);
