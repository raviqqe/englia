import { type ReactNode, Suspense } from "react";
import styles from "./layout.module.scss";
import { type IProps as IPageProps } from "./page";
import {
  Footer,
  Loading,
  ReferenceList,
  WiktionaryNotice,
} from "@/app/components";
import { WordDefinition } from "@/app/components/server";
import { decodeWordSlug } from "@/app/utilities";

interface IProps extends IPageProps {
  children: ReactNode;
}

export default ({ params: { word }, children }: IProps): JSX.Element => (
  <>
    <div className={styles.definition}>
      <Suspense fallback={<Loading />}>
        {/* @ts-expect-error server component */}
        <WordDefinition actionable={true} word={decodeWordSlug(word, "")} />
        {children}
      </Suspense>
    </div>
    <aside className={styles.sideBar}>
      <ReferenceList word={word} />
      <Footer className={styles.footer}>
        <WiktionaryNotice />
      </Footer>
    </aside>
  </>
);
