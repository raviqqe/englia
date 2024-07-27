import configuration from "@dictionary/application/configuration";
import { Suspense } from "react";
import { WordDefinitionContainer } from "./WordDefinitionContainer.js";
import styles from "./route.module.css";
import { Footer } from "~/app/components/Footer.js";
import { WiktionaryNotice } from "~/app/components/WiktionaryNotice.js";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { GoogleAd } from "~/app/components/client/GoogleAd.js";
import { ReferenceList } from "~/app/components/server/ReferenceList.js";
import { SimilarWordList } from "~/app/components/server/SimilarWordList.js";
import systemStyles from "~/app/system.module.scss";
import {
  buildCanonicalWordUrl,
  buildDefinitionUrl,
  cachedDefer,
  createTitle,
  generateOpenGraph,
  generateWordDefinitionDescription,
} from "~/app/utility.js";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";
import {
  Await,
  MetaFunction,
  Outlet,
  useLoaderData,
  useParams,
} from "@remix-run/react";
import { LoaderFunctionArgs } from "react-router";
import { TypedDeferredData } from "@remix-run/server-runtime";
import * as domain from "@dictionary/domain";
import { WordDefinition } from "~/app/components/server/WordDefinition.js";

export const meta: MetaFunction = async ({ params: { word = "" } }) => {
  const definition = await wordDefinitionFinder.find(word);
  const canonicalUrl = buildCanonicalWordUrl(definition);
  const title = createTitle(word + " - Definition & Meaning");
  const description = generateWordDefinitionDescription(word, definition);

  return [
    {
      alternates: canonicalUrl ? { canonical: canonicalUrl } : {},
    },
    { title },
    {
      name: "description",
      content: description,
    },
    {
      openGraph: generateOpenGraph({
        description,
        title,
        url: buildDefinitionUrl(word),
        word,
      }),
    },
  ];
};

export interface Props {
  params: {
    word: string;
  };
}

export const loader = async ({
  params: { word = "" },
}: LoaderFunctionArgs): Promise<
  TypedDeferredData<{ definition: Promise<domain.WordDefinition | null> }>
> => {
  return cachedDefer({ definition: wordDefinitionFinder.find(word) });
};

export default (): JSX.Element => {
  const { word = "" } = useParams();
  const { definition } = useLoaderData<typeof loader>();

  // TODO
  //await redirectToCanonicalForm("/definition", word);

  return (
    <>
      <WordDefinitionContainer word={word}>
        <Suspense fallback={null}>
          <Await resolve={definition}>
            {(definition) =>
              definition ? (
                <WordDefinition actionable definition={definition} />
              ) : (
                <WordNotFoundMessage word={word} />
              )
            }
          </Await>
        </Suspense>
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
            <Await resolve={definition}>
              {(definition) => definition && <ReferenceList word={word} />}
            </Await>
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
