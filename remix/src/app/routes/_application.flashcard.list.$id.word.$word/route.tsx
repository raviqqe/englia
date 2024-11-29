import { type SimpleWordDefinition } from "@dictionary/domain";
import { Await, useLoaderData, useParams } from "@remix-run/react";
import { type LoaderFunctionArgs } from "@remix-run/server-runtime";
import { Suspense, useEffect } from "react";
import { useWordList } from "../_application.flashcard.list.$id/hooks/word-list.js";
import { NextButton } from "./NextButton.js";
import { Flashcard } from "~/app/components/Flashcard.js";
import { Loading } from "~/app/components/Loading.js";
import { cachedData, type RouterData } from "~/app/utility.js";
import { simpleWordDefinitionFinder } from "~/main/edge/simple-word-definition-finder.js";

const NotFound = (): null => {
  const { next } = useWordList();

  useEffect(() => {
    next?.();
  }, [next]);

  return null;
};

export const loader = ({
  params: { word = "" },
}: LoaderFunctionArgs): RouterData<{
  definition: Promise<SimpleWordDefinition | null>;
}> => cachedData({ definition: simpleWordDefinitionFinder.find(word) });

export default (): JSX.Element => {
  const { word = "" } = useParams();
  const { definition } = useLoaderData<typeof loader>();

  return (
    <>
      <NextButton />
      <Suspense fallback={<Loading />}>
        <Await resolve={definition}>
          {(definition) =>
            definition ? (
              <Flashcard {...definition} word={word} />
            ) : (
              <NotFound />
            )
          }
        </Await>
      </Suspense>
    </>
  );
};
