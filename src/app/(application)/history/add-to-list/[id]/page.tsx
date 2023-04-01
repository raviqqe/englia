import styles from "./page.module.scss";
import { Breadcrumb, BreadcrumbList, Title } from "@/app/components";
import { ListName } from "./ListName";
import { SearchHistory } from "./SearchHistory";
import { DoneButton } from "./DoneButton";

export const dynamic = "force-static";

interface Props {
  params: {
    id: string;
  };
}

export default ({ params: { id } }: Props): JSX.Element => {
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
