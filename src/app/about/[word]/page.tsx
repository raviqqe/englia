import { Suspense } from "react";
import styles from "./page.module.scss";
import { Link, Loading } from "@/app/components";
import { WordDefinition } from "@/app/components/server";
import { decodeWordSlug } from "@/app/utilities";

// This is never rendered on clients.
const defaultWord = "a";

// TODO Is this necessary to enable SSG?
export const generateStaticParams = (): never[] => [];

interface IProps {
  params: {
    word: string;
  };
}

export default ({ params: { word } }: IProps): JSX.Element => {
  word = decodeWordSlug(word, defaultWord);

  return (
    <div className={styles.container}>
      <div className={styles.definitionContainer}>
        <Suspense
          fallback={
            <div className={styles.loading}>
              <Loading />
            </div>
          }
        >
          {/* @ts-expect-error server component */}
          <WordDefinition word={word} />
        </Suspense>
      </div>
      <div className={styles.linkContainer}>
        <Link href={"/definition/" + word}>View in App</Link>
      </div>
    </div>
  );
};
