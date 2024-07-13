import configuration from "@dictionary/application/configuration";
import { Suspense, type ReactNode } from "react";
import systemStyles from "../../../system.module.css";
import { WordDefinitionContainer } from "../WordDefinitionContainer.jsx";
import styles from "./layout.module.css";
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
  modal: ReactNode;
}

export default async ({
  params,
  children,
  modal,
}: Props): Promise<JSX.Element> => {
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
      <aside className={styles.sideBar}>
        <Suspense
          fallback={
            <SimilarWordList
              className={systemStyles.loading}
              word={configuration.loaderWord}
            />
          }
        >
          <SimilarWordList word={word} />
          <Suspense
            fallback={
              <ReferenceList
                className={systemStyles.loading}
                word={configuration.loaderWord}
              />
            }
          >
            {definition && <ReferenceList word={word} />}
            <Footer className={styles.footer}>
              <WiktionaryNotice />
            </Footer>
            <GoogleAd />
          </Suspense>
        </Suspense>
      </aside>
      {children}
      {modal}
    </>
  );
};
