import type * as domain from "@dictionary/domain";
import { Await, useLoaderData, useSearchParams } from "@remix-run/react";
import {
  defer,
  type TypedDeferredData,
  type LoaderFunctionArgs,
} from "@remix-run/server-runtime";
import { Suspense } from "react";
import { Loading } from "~/app/components/Loading.js";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { WordDefinition } from "~/app/components/server/WordDefinition.js";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";

export const loader = ({
  request,
}: LoaderFunctionArgs): TypedDeferredData<{
  definition: Promise<domain.WordDefinition | null> | null;
}> => {
  const word = new URL(request.url).searchParams.get("word");

  return defer({
    definition: word ? wordDefinitionFinder.find(word) : null,
  });
};

export default (): JSX.Element | null => {
  const [parameters] = useSearchParams();
  const word = parameters.get("word");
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
