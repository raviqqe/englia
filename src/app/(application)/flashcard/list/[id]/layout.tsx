import { type ReactNode } from "react";
import { ListName } from "./ListName.jsx";
import { WordListProvider } from "./hooks/word-list.jsx";
import styles from "./layout.module.scss";
import { Breadcrumb } from "@/app/components/Breadcrumb.jsx";
import { BreadcrumbList } from "@/app/components/BreadcrumbList.jsx";
import { Title } from "@/app/components/Title.jsx";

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
