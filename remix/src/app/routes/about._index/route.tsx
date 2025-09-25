import configuration from "@dictionary/application/configuration";
import type * as domain from "@dictionary/domain";
import { type JSX, Suspense } from "react";
import { Await, useLoaderData } from "react-router";
import { Loading } from "~/app/components/Loading.js";
import { WordDefinition } from "~/app/components/WordDefinition.js";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";

export const loader = (): {
  definition: Promise<domain.WordDefinition | null>;
} => ({
  definition: wordDefinitionFinder.find(configuration.defaultWord),
});

export const ServerComponent = (): JSX.Element => {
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
