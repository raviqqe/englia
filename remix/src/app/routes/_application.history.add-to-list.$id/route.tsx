import { type JSX } from "react";
import { useParams } from "react-router";
import { DoneButton } from "./DoneButton.js";
import { ListName } from "./ListName.js";
import { SearchHistory } from "./SearchHistory.js";
import styles from "./route.module.css";
import { Breadcrumb } from "~/app/components/Breadcrumb.js";
import { BreadcrumbList } from "~/app/components/BreadcrumbList.js";
import { Title } from "~/app/components/Title.js";

export default (): JSX.Element => {
  const { id = "" } = useParams();

  return (
    <main className={styles.container}>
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
