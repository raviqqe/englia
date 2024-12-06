import configuration from "@dictionary/application/configuration";
import { useAsyncRetry } from "@raviqqe/react-hooks";
import { type JSX } from "react";
import { useParams } from "react-router";
import styles from "./route.module.css";
import { Breadcrumb } from "~/app/components/Breadcrumb.js";
import { BreadcrumbList } from "~/app/components/BreadcrumbList.js";
import { Loading } from "~/app/components/Loading.js";
import { Title } from "~/app/components/Title.js";
import { WordList } from "~/app/components/client/WordList.js";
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
  const { retry, value } = useAsyncRetry(() => wordListFinder.find(id), [id]);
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
