import { Suspense, type ReactNode } from "react";
import { WordDefinitionContainer } from "../WordDefinitionContainer.jsx";
import styles from "./layout.module.scss";
import { type Props as PageProps } from "./page.js";
import { Footer } from "@/app/components/Footer.jsx";
import { WiktionaryNotice } from "@/app/components/WiktionaryNotice.jsx";
import { WordNotFoundMessage } from "@/app/components/WordNotFoundMessage.jsx";
import { GoogleAd } from "@/app/components/client/GoogleAd.jsx";
import { ReferenceList } from "@/app/components/server/ReferenceList.jsx";
import { SimilarWordList } from "@/app/components/server/SimilarWordList.jsx";
import { WordDefinition } from "@/app/components/server/WordDefinition.jsx";
import { decodeParameters } from "@/app/utility.js";
import { wordDefinitionFinder } from "@/main/edge/word-definition-finder.js";

interface Props extends PageProps {
  children: ReactNode;
}

export default async ({ params, children }: Props): Promise<JSX.Element> => {
  const word = decodeParameters(params).word ?? "";
  const definition = await wordDefinitionFinder.find(word);

  return (
    <>
      <WordDefinitionContainer word={word}>
        {definition ? (
          <WordDefinition actionable definition={definition} />
        ) : (
          <WordNotFoundMessage word={word} />
        )}
      </WordDefinitionContainer>
      <Suspense>
        <aside className={styles.sideBar}>
          <SimilarWordList word={word} />
          {definition && <ReferenceList word={word} />}
          <Footer className={styles.footer}>
            <WiktionaryNotice />
          </Footer>
          <GoogleAd />
        </aside>
      </Suspense>
      {children}
    </>
  );
};
