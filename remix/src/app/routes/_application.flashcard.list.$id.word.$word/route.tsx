import { NextButton } from "./NextButton.js";
import { Flashcard } from "~/app/components/Flashcard.js";
import { simpleWordDefinitionFinder } from "~/main/edge/simple-word-definition-finder.js";
import { Await, useLoaderData, useParams } from "@remix-run/react";
import { cachedDefer } from "~/app/utility.js";
import {
  LoaderFunctionArgs,
  TypedDeferredData,
} from "@remix-run/server-runtime";
import * as domain from "@dictionary/domain";
import { Suspense } from "react";
import { Loading } from "~/app/components/Loading.js";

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
