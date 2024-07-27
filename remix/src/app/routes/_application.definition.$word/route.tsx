import configuration from "@dictionary/application/configuration";
import type * as domain from "@dictionary/domain";
import {
  Await,
  type MetaFunction,
  Outlet,
  useLoaderData,
  useParams,
} from "@remix-run/react";
import { type TypedDeferredData } from "@remix-run/server-runtime";
import { Suspense } from "react";
import { type LoaderFunctionArgs } from "react-router";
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
import {
  buildCanonicalWordUrl,
  buildDefinitionUrl,
  cachedDefer,
  createTitle,
  generateWordDefinitionDescription,
} from "~/app/utility.js";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";
import { generateOpenGraph } from "~/app/utility/server.js";

export const meta: MetaFunction<typeof loader> = ({
  params: { word = "" },
  data,
}) => {
  if (!data) {
    throw new Error("Empty loader data");
  }

  const { definition } = data;
  const canonicalUrl = definition ? buildCanonicalWordUrl(definition) : null;
  const title = createTitle(word + " - Definition & Meaning");
  const description = generateWordDefinitionDescription(word, definition);

  return [
    ...(canonicalUrl
      ? generateOpenGraph({
          description,
          title,
          url: canonicalUrl,
          word,
        })
      : []),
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
  TypedDeferredData<{ definition: domain.WordDefinition | null }>
> => cachedDefer({ definition: await wordDefinitionFinder.find(word) });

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
