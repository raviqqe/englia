import configuration from "@dictionary/application/configuration";
import { type Metadata } from "next";
import { Suspense } from "react";
import { WordDefinitionContainer } from "./WordDefinitionContainer.js";
import styles from "./route.module.css";
import { Footer } from "~/app/components/Footer.js";
import { WiktionaryNotice } from "~/app/components/WiktionaryNotice.js";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { GoogleAd } from "~/app/components/client/GoogleAd.js";
import { ReferenceList } from "~/app/components/server/ReferenceList.js";
import { SimilarWordList } from "~/app/components/server/SimilarWordList.js";
import { WordDefinition } from "~/app/components/server/WordDefinition.js";
import systemStyles from "~/app/system.module.scss";
import { redirectToCanonicalForm } from "~/app/utility/server.js";
import {
  buildCanonicalWordUrl,
  buildDefinitionUrl,
  cachedDefer,
  createTitle,
  decodeParameters,
  generateOpenGraph,
  generateWordDefinitionDescription,
} from "~/app/utility.js";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";
import { Outlet, useParams } from "@remix-run/react";
import { LoaderFunctionArgs } from "react-router";
import { TypedDeferredData } from "@remix-run/server-runtime";
import { WordDefinition } from "@dictionary/domain";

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

export const loader = async ({
  params: { word = "" },
}: LoaderFunctionArgs): Promise<
  TypedDeferredData<{ definition: Promise<WordDefinition> }>
> => {
  return cachedDefer({ definition: wordDefinitionFinder.find(word) });
};

export default (): JSX.Element => {
  const { word } = useParams();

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
      <Outlet />
    </>
  );
};
