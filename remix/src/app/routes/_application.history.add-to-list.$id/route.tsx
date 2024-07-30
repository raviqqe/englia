import { useParams } from "@remix-run/react";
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
              <Breadcrumb href="/history" key={0}>
                Add to Word List
              </Breadcrumb>,
              <Breadcrumb href={`/history/add-to-list/${id}`} key={1}>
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
