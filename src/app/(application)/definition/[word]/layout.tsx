import { type ReactNode, Suspense } from "react";
import styles from "./layout.module.scss";
import { type IProps as IPageProps } from "./page";
import { Footer, Loading, WiktionaryNotice } from "@/app/components";
import { ReferenceList, WordDefinition } from "@/app/components/server";
import { decodeWordSlug } from "@/app/utilities";
import { wordSearcher } from "@/main/server";

interface IProps extends IPageProps {
  children: ReactNode;
}

export default async ({ params: { word }, children }: IProps): JSX.Element => {
  word = decodeWordSlug(word, "");
  const definition = await wordSearcher.search(word);

  return (
    <>
      <div className={styles.definition}>
        <Suspense fallback={<Loading />}>
          {/* @ts-expect-error server component */}
          <WordDefinition actionable definition={definition} />
          {children}
        </Suspense>
      </div>
      <aside className={styles.sideBar}>
        {/* @ts-expect-error server component */}
        {definition && <ReferenceList word={word} />}
        <Footer className={styles.footer}>
          <WiktionaryNotice />
        </Footer>
      </aside>
    </>
  );
};
