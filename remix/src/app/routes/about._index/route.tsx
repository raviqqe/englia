import type * as domain from "@dictionary/domain";
import { useLoaderData, useParams } from "@remix-run/react";
import { TypedResponse } from "@remix-run/server-runtime";
import { WordNotFoundMessage } from "~/app/components/WordNotFoundMessage.js";
import { WordDefinition } from "~/app/components/server/WordDefinition.js";
import { cachedJson } from "~/app/utility.js";
import { wordDefinitionFinder } from "~/main/edge/word-definition-finder.js";

const defaultWord = "infinity";

export const loader = async (): Promise<
  TypedResponse<{
    definition: domain.WordDefinition | null;
  }>
> => cachedJson({ definition: await wordDefinitionFinder.find(defaultWord) });

export default (): JSX.Element => {
  const { word } = useParams();
  const { definition } = useLoaderData<typeof loader>();

  return definition ? (
    <WordDefinition definition={definition} />
  ) : (
    <WordNotFoundMessage word={word} />
  );
};
