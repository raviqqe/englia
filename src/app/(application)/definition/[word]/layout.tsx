import { type ReactNode, Suspense } from "react";
import styles from "./layout.module.scss";
import { type IProps as IPageProps } from "./page";
import { Loading } from "@/app/components";
import { WordDefinition } from "@/app/components/server";
import { decodeWordSlug } from "@/app/utilities";

interface IProps extends IPageProps {
  children: ReactNode;
}

export default ({ params: { word }, children }: IProps): JSX.Element => (
  <Suspense
    fallback={
      <div className={styles.loading}>
        <Loading />
      </div>
    }
  >
    {/* @ts-expect-error server component */}
    <WordDefinition actionable={true} word={decodeWordSlug(word, "")} />
    {children}
  </Suspense>
);
