import configuration from "@dictionary/application/configuration";
import type * as domain from "@dictionary/domain";
import { useLoaderData } from "@remix-run/react";
import { type TypedResponse } from "@remix-run/server-runtime";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { WordDefinition } from "~/app/components/server/WordDefinition.js";
import { cachedJson } from "~/app/utility.js";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";

export const loader = async (): Promise<
  TypedResponse<{
    definition: domain.WordDefinition | null;
  }>
> =>
  cachedJson({
    definition: await wordDefinitionFinder.find(configuration.defaultWord),
  });

export default (): JSX.Element => {
  const { definition } = useLoaderData<typeof loader>();

  return definition ? (
    <WordDefinition definition={definition} />
  ) : (
    <WordNotFoundMessage word={configuration.defaultWord} />
  );
};
