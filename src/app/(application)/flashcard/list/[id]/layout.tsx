import { type ReactNode } from "react";
import styles from "./layout.module.scss";
import { WordListProvider } from "./hooks/word-list";
import { Breadcrumb, BreadcrumbList, Title } from "@/app/components";
import { ListBreadcrumb } from "./ListBreadcrumb";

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
            <ListBreadcrumb key={1} id={id} />,
          ]}
        </BreadcrumbList>
      </Title>
      <div className={styles.content}>
        <div className={styles.flashcard}>{children}</div>
      </div>
    </main>
  </WordListProvider>
);
