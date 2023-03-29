import { type ReactNode } from "react";
import styles from "./layout.module.scss";
import { type Props as PageProps } from "./page";
import {
  Footer,
  Title,
  WiktionaryNotice,
  WordNotFoundMessage,
} from "@/app/components";
import { ReferenceList, WordDefinition } from "@/app/components/server";
import { decodeWordSlug } from "@/app/utilities";
import { wordSearcher } from "@/main/server";

interface Props extends PageProps {
  children: ReactNode;
}

export default async ({
  params: { word },
  children,
}: Props): Promise<JSX.Element> => {
  word = decodeWordSlug(word, "");
  const definition = await wordSearcher.search(word);

  return (
    <>
      <Title className={styles.title}>Definition and Meaning of ${word}</Title>
      <div className={styles.definition}>
        {definition ? (
          <WordDefinition actionable definition={definition} />
        ) : (
          <WordNotFoundMessage word={word} />
        )}
      </div>
      <aside className={styles.sideBar}>
        {/* @ts-expect-error server component */}
        {definition && <ReferenceList word={word} />}
        <Footer className={styles.footer}>
          <WiktionaryNotice />
        </Footer>
      </aside>
      {children}
    </>
  );
};
