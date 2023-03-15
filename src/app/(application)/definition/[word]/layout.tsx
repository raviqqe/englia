import { type ReactNode, Suspense } from "react";
import styles from "./layout.module.scss";
import { type IProps as IPageProps } from "./page";
import { Loading, ReferenceList } from "@/app/components";
import { WordDefinition } from "@/app/components/server";
import { decodeWordSlug } from "@/app/utilities";

interface IProps extends IPageProps {
  children: ReactNode;
}

export default ({ params: { word }, children }: IProps): JSX.Element => (
  <>
    <Suspense fallback={<Loading />}>
      {/* @ts-expect-error server component */}
      <WordDefinition
        actionable={true}
        className={styles.definition}
        word={decodeWordSlug(word, "")}
      />
      {children}
    </Suspense>
    <aside className={styles.sideBar}>
      <ReferenceList word={word} />
    </aside>
  </>
);
