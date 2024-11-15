import configuration from "@dictionary/application/configuration";
import type * as domain from "@dictionary/domain";
import { Await, useLoaderData } from "@remix-run/react";
import { Suspense } from "react";
import { Loading } from "~/app/components/Loading.js";
import { WordDefinition } from "~/app/components/WordDefinition.js";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { cachedData, type RemixData } from "~/app/utility.js";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";

export const loader = async (): Promise<
  RemixData<{ definition: domain.WordDefinition | null }>
> =>
  cachedData({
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
