import type { JSX } from "react";
import { useParams } from "react-router";
import { Breadcrumb } from "~/app/components/Breadcrumb.js";
import { BreadcrumbList } from "~/app/components/BreadcrumbList.js";
import { Title } from "~/app/components/Title.js";
import { DoneButton } from "./DoneButton.js";
import { ListName } from "./ListName.js";
import styles from "./route.module.css";
import { SearchHistory } from "./SearchHistory.js";

export default (): JSX.Element => {
  const { id = "" } = useParams();

  return (
    <main className={styles.root}>
      <div className={styles.header}>
        <Title>
          <BreadcrumbList>
            {[
              <Breadcrumb key={0} to="/history">
                Add to Word List
              </Breadcrumb>,
              <Breadcrumb key={1} to={`/history/add-to-list/${id}`}>
                <ListName id={id} />
              </Breadcrumb>,
            ]}
          </BreadcrumbList>
        </Title>
        <DoneButton />
      </div>
      <SearchHistory id={id} />
    </main>
  );
};
