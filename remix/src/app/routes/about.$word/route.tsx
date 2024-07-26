import type * as domain from "@dictionary/domain";
import { Await, useLoaderData, useParams } from "@remix-run/react";
import {
  type TypedDeferredData,
  type LoaderFunctionArgs,
} from "@remix-run/server-runtime";
import { Suspense } from "react";
import { Loading } from "~/app/components/Loading.js";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { WordDefinition } from "~/app/components/server/WordDefinition.js";
import { cachedDefer } from "~/app/utility.js";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";

export const loader = ({
  params: { word },
}: LoaderFunctionArgs): TypedDeferredData<{
  definition: Promise<domain.WordDefinition | null> | null;
}> =>
  cachedDefer({
    definition: word ? wordDefinitionFinder.find(word) : null,
  });

export default (): JSX.Element | null => {
  const { word } = useParams();
  const { definition } = useLoaderData<typeof loader>();

  return word ? (
    <Suspense fallback={<Loading />}>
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
