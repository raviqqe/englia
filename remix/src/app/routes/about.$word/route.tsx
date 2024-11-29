import configuration from "@dictionary/application/configuration";
import type * as domain from "@dictionary/domain";
import { Await, useLoaderData, useParams } from "@remix-run/react";
import { type LoaderFunctionArgs } from "@remix-run/server-runtime";
import { Suspense } from "react";
import { WordDefinition } from "~/app/components/WordDefinition.js";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { cachedData, type RouterData } from "~/app/utility.js";
import utilityStyles from "~/app/utility.module.css";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";

export const loader = async ({
  params: { word },
}: LoaderFunctionArgs): Promise<
  RouterData<{
    definition: Promise<domain.WordDefinition | null> | null;
    loaderDefinition: domain.WordDefinition | null;
  }>
> =>
  cachedData({
    definition: word ? wordDefinitionFinder.find(word) : null,
    loaderDefinition: await wordDefinitionFinder.find(configuration.loaderWord),
  });

export default (): JSX.Element | null => {
  const { word } = useParams();
  const { definition, loaderDefinition } = useLoaderData<typeof loader>();

  return word ? (
    <Suspense
      fallback={
        loaderDefinition && (
          <WordDefinition
            className={utilityStyles.loading}
            definition={loaderDefinition}
          />
        )
      }
    >
      <Await resolve={definition}>
        {(definition) =>
          definition ? (
            <WordDefinition definition={definition} />
          ) : (
            <WordNotFoundMessage word={word} />
          )
        }
      </Await>
    </Suspense>
  ) : null;
};
