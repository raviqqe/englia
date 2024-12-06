import { type JSX } from "react";
import { Outlet, useParams } from "react-router";
import { ListName } from "./ListName.js";
import { WordListProvider } from "./hooks/word-list.js";
import styles from "./route.module.css";
import { Breadcrumb } from "~/app/components/Breadcrumb.js";
import { BreadcrumbList } from "~/app/components/BreadcrumbList.js";
import { Title } from "~/app/components/Title.js";

export default (): JSX.Element => {
  const { id = "" } = useParams();

  return (
    <WordListProvider id={id}>
      <main className={styles.container}>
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
