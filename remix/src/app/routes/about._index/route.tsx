import * as configuration from "@dictionary/application/configuration";
import type * as domain from "@dictionary/domain";
import { Await, useLoaderData } from "@remix-run/react";
import { type TypedDeferredData } from "@remix-run/server-runtime";
import { Suspense } from "react";
import { Loading } from "~/app/components/Loading.js";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { WordDefinition } from "~/app/components/server/WordDefinition.js";
import { cachedDefer } from "~/app/utility.js";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";

export const loader = async (): Promise<
  TypedDeferredData<{
    definition: domain.WordDefinition | null;
  }>
> =>
  cachedDefer({
    definition: await wordDefinitionFinder.find(configuration.defaultWord),
  });

export default (): JSX.Element => {
  const { definition } = useLoaderData<typeof loader>();

  return (
    <Suspense fallback={<Loading />}>
      <Await resolve={definition}>
        {(definition) =>
          definition ? (
            <WordDefinition definition={definition} />
          ) : (
            <WordNotFoundMessage word={configuration.defaultWord} />
          )
        }
      </Await>
    </Suspense>
  );
};
