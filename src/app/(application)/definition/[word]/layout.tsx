import { type ReactNode } from "react";
import styles from "./layout.module.scss";
import { type Props as PageProps } from "./page.js";
import { GoogleAd } from "@/app/components/client.js";
import {
  ReferenceList,
  SimilarWordList,
  WordDefinition,
} from "@/app/components/server.js";
import {
  Footer,
  Title,
  WiktionaryNotice,
  WordNotFoundMessage,
} from "@/app/components.js";
import { decodeParameters } from "@/app/utility.js";
import { wordDefinitionFinder } from "@/main/edge.js";

interface Props extends PageProps {
  children: ReactNode;
}

export default async ({ params, children }: Props): Promise<JSX.Element> => {
  const word = decodeParameters(params).word ?? "";
  const definition = await wordDefinitionFinder.find(word);

  return (
    <>
      <div className={styles.definition}>
        <Title>Definition of "{word}"</Title>
        {definition ? (
          <WordDefinition actionable definition={definition} />
        ) : (
          <WordNotFoundMessage word={word} />
        )}
      </div>
      <aside className={styles.sideBar}>
        {/* @ts-expect-error server component */}
        <SimilarWordList word={word} />
        {/* @ts-expect-error server component */}
        {definition && <ReferenceList word={word} />}
        <Footer className={styles.footer}>
          <WiktionaryNotice />
        </Footer>
        <GoogleAd />
      </aside>
      {children}
    </>
  );
};
