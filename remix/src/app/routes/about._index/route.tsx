import configuration from "@dictionary/application/configuration";
import { type JSX, Suspense } from "react";
import { Await } from "react-router";
import { Loading } from "~/app/components/Loading.js";
import { WordDefinition } from "~/app/components/WordDefinition.js";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";

export const ServerComponent = async (): Promise<JSX.Element> => {
  const definition = wordDefinitionFinder.find(configuration.defaultWord);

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
