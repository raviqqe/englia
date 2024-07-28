import * as configuration from "@dictionary/application/configuration";
import { type Metadata } from "next";
import { Suspense } from "react";
import systemStyles from "../../../system.module.css";
import { WordDefinitionContainer } from "./WordDefinitionContainer.jsx";
import styles from "./layout.module.css";
import { Footer } from "@/app/components/Footer.jsx";
import { WiktionaryNotice } from "@/app/components/WiktionaryNotice.jsx";
import { WordNotFoundMessage } from "@/app/components/WordNotFoundMessage.jsx";
import { GoogleAd } from "@/app/components/client/GoogleAd.jsx";
import { ReferenceList } from "@/app/components/server/ReferenceList.jsx";
import { SimilarWordList } from "@/app/components/server/SimilarWordList.jsx";
import { WordDefinition } from "@/app/components/server/WordDefinition.jsx";
import { redirectToCanonicalForm } from "@/app/utility/server.js";
import {
  buildCanonicalWordUrl,
  buildDefinitionUrl,
  createTitle,
  decodeParameters,
  generateOpenGraph,
  generateWordDefinitionDescription,
} from "@/app/utility.js";
import { wordDefinitionFinder } from "@/main/edge/word-definition-finder.js";

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const word = decodeParameters(params).word ?? "";
  const definition = await wordDefinitionFinder.find(word);
  const canonicalUrl = buildCanonicalWordUrl(definition);
  const content = {
    description: generateWordDefinitionDescription(word, definition),
    title: createTitle(word + " - Definition & Meaning"),
  };

  return {
    ...content,
    alternates: canonicalUrl ? { canonical: canonicalUrl } : {},
    openGraph: generateOpenGraph({
      url: buildDefinitionUrl(word),
      word,
      ...content,
    }),
  };
};

export interface Props {
  params: {
    word: string;
  };
}

export default async ({ params }: Props): Promise<JSX.Element> => {
  const word = decodeParameters(params).word ?? "";
  const promise = wordDefinitionFinder.find(word);

  await redirectToCanonicalForm("/definition", word);

  const definition = await promise;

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
    </>
  );
};
