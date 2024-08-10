import configuration from "@dictionary/application/configuration";
import { useParams } from "@remix-run/react";
import styles from "./route.module.css";
import { Breadcrumb } from "~/app/components/Breadcrumb.js";
import { BreadcrumbList } from "~/app/components/BreadcrumbList.js";
import { Loading } from "~/app/components/Loading.js";
import { Title } from "~/app/components/Title.js";
import { WordList } from "~/app/components/client/WordList.js";
import { useAsyncRetry } from "~/app/hooks/async-retry.js";
import { useFake } from "~/app/hooks/fake.js";
import { emptyName } from "~/app/utility.js";
import { wordListFinder } from "~/main/client/word-list-finder.js";

const fakeList = {
  id: "",
  name: configuration.fake.listName,
  time: new Date(),
};

export default (): JSX.Element => {
  const { id = "" } = useParams();
  const { value, retry } = useAsyncRetry(() => wordListFinder.find(id), []);
  const fake = useFake();
  const list = fake ? fakeList : value;

  return (
    <main className={styles.container}>
      <Title>
        <BreadcrumbList>
          {[
            <Breadcrumb key={0} to="/list">
              Word Lists
            </Breadcrumb>,
            <Breadcrumb key={1} to={`/list/${id}`}>
              {list?.name ?? emptyName}
            </Breadcrumb>,
          ]}
        </BreadcrumbList>
      </Title>
      {list ? <WordList list={list} onRename={retry} /> : <Loading />}
    </main>
  );
};
