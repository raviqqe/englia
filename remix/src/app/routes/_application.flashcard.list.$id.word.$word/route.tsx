import type * as domain from "@dictionary/domain";
import { Await, useLoaderData, useParams } from "@remix-run/react";
import {
  type LoaderFunctionArgs,
  type TypedDeferredData,
} from "@remix-run/server-runtime";
import { Suspense } from "react";
import { NextButton } from "./NextButton.js";
import { Flashcard } from "~/app/components/Flashcard.js";
import { Loading } from "~/app/components/Loading.js";
import { cachedDefer } from "~/app/utility.js";
import { simpleWordDefinitionFinder } from "~/main/edge/simple-word-definition-finder.js";

export const loader = ({
  params: { word = "" },
}: LoaderFunctionArgs): TypedDeferredData<{
  definition: Promise<domain.SimpleWordDefinition | null>;
}> => cachedDefer({ definition: simpleWordDefinitionFinder.find(word) });

export default (): JSX.Element => {
  const { word = "" } = useParams();
  const { definition } = useLoaderData<typeof loader>();

  // TODO Handle a word not found.
  return (
    <>
      <NextButton />
      <Suspense fallback={<Loading />}>
        <Await resolve={definition}>
          {(definition) =>
            definition && <Flashcard {...definition} word={word} />
          }
        </Await>
      </Suspense>
    </>
  );
};
