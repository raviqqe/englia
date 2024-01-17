import { DoneButton } from "./DoneButton.jsx";
import { ListName } from "./ListName.jsx";
import { SearchHistory } from "./SearchHistory.jsx";
import styles from "./page.module.scss";
import { Breadcrumb } from "@/app/components/Breadcrumb.jsx";
import { BreadcrumbList } from "@/app/components/BreadcrumbList.jsx";
import { Title } from "@/app/components/Title.jsx";

export const runtime = "experimental-edge";

interface Props {
  params: {
    id: string;
  };
}

export default ({ params: { id } }: Props): JSX.Element => (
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
