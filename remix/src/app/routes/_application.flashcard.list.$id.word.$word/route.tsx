import { type SimpleWordDefinition } from "@dictionary/domain";
import { Suspense } from "react";
import {
  Await,
  type LoaderFunctionArgs,
  useLoaderData,
  useParams,
} from "react-router";
import { useAsync } from "react-use";
import { useWordList } from "../_application.flashcard.list.$id/hooks/word-list.js";
import { NextButton } from "./NextButton.js";
import { Flashcard } from "~/app/components/Flashcard.js";
import { Loading } from "~/app/components/Loading.js";
import { cachedData, type RemixData } from "~/app/utility.js";
import { simpleWordDefinitionFinder } from "~/main/edge/simple-word-definition-finder.js";

const NotFound = (): null => {
  const { next } = useWordList();

  useAsync(async () => {
    await next?.();
  }, [next]);

  return null;
};

export const loader = ({
  params: { word = "" },
}: LoaderFunctionArgs): RemixData<{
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
