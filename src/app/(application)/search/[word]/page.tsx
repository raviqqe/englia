import { cookies } from "next/headers";
import Image from "next/image";
import { Suspense } from "react";
import { WordDefinition } from "./WordDefinition";
import { SearchBar } from "./SearchBar";
import styles from "./page.module.scss";
import { Loading } from "@/app/components";

const iconSize = 512;

interface IProps {
  params: {
    word: string;
  };
}

export default ({ params: { word } }: IProps): JSX.Element => {
  // TODO Remove this hack when SSG is fixed in Next.js.
  word = decodeURI(word) === "[word]" ? "" : word;

  const subscribed = cookies().get("subscribed")?.value === true.toString();

  return (
    <main className={styles.container}>
      <SearchBar autoFocus={!word} />
      {word ? (
        <Suspense
          fallback={
            <div className={styles.loading}>
              <Loading />
            </div>
          }
        >
          <div className={styles.definition}>
            {/* @ts-expect-error server component */}
            <WordDefinition rich={subscribed} word={word} />
          </div>
        </Suspense>
      ) : (
        <div className={styles.icon}>
          <Image
            alt="logo"
            height={iconSize}
            src="/icon.svg"
            width={iconSize}
          />
        </div>
      )}
    </main>
  );
};
