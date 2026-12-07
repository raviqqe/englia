import type { JSX } from "react";
import { Outlet, useParams } from "react-router";
import { Breadcrumb } from "~/app/components/Breadcrumb.js";
import { BreadcrumbList } from "~/app/components/BreadcrumbList.js";
import { Title } from "~/app/components/Title.js";
import { WordListProvider } from "./hooks/word-list.js";
import { ListName } from "./ListName.js";
import styles from "./route.module.css";

export default (): JSX.Element => {
  const { id = "" } = useParams();

  return (
    <WordListProvider id={id}>
      <main className={styles.root}>
        <Title>
          <BreadcrumbList>
            {[
              <Breadcrumb key={0} to="/flashcard">
                Flashcards
              </Breadcrumb>,
              <Breadcrumb key={1} to={`/flashcard/list/${id}`}>
                <ListName />
              </Breadcrumb>,
            ]}
          </BreadcrumbList>
        </Title>
        <div className={styles.content}>
          <div className={styles.flashcard}>
            <Outlet />
          </div>
        </div>
      </main>
    </WordListProvider>
  );
};
