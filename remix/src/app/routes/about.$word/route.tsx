import configuration from "@dictionary/application/configuration";
import type * as domain from "@dictionary/domain";
import { Await, useLoaderData, useParams } from "@remix-run/react";
import {
  type LoaderFunctionArgs,
  type TypedDeferredData,
} from "@remix-run/server-runtime";
import { Suspense } from "react";
import { WordDefinition } from "~/app/components/WordDefinition.js";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { cachedDefer } from "~/app/utility.js";
import utilityStyles from "~/app/utility.module.css";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";

export const loader = async ({
  params: { word },
}: LoaderFunctionArgs): Promise<
  TypedDeferredData<{
    definition: Promise<domain.WordDefinition | null> | null;
    loaderDefinition: domain.WordDefinition | null;
  }>
> =>
  cachedDefer({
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
