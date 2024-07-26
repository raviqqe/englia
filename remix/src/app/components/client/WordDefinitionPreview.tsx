import { Suspense, useMemo } from "react";
import { LoadingText } from "../LoadingText.js";
import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.js";
import {
  WordDefinitionPreview as Preview,
  type Props as PreviewProps,
} from "../WordDefinitionPreview.js";
import { WordDefinitionPreviewDescription } from "../WordDefinitionPreviewDescription.js";
import { clientApiClient } from "~/main/client/client-api-client.js";
import { Await } from "@remix-run/react";

type Props = Pick<
  PreviewProps,
  "antonymLinkDisabled" | "className" | "synonymLinkDisabled" | "word"
>;

export const WordDefinitionPreview = ({
  word,
  ...props
}: Props): JSX.Element => {
  const partsOfSpeech = useMemo(
    () => clientApiClient.listPartsOfSpeech(word),
    [word],
  );
  const definition = useMemo(
    () => clientApiClient.findSimpleWordDefinition(word),
    [word],
  );

  return (
    <Preview
      {...props}
      description={
        <Suspense fallback={<LoadingText />}>
          <Await resolve={definition}>
            {(definition) => (
              <WordDefinitionPreviewDescription>
                {definition?.description ?? ""}
              </WordDefinitionPreviewDescription>
            )}
          </Await>
        </Suspense>
      }
      partsOfSpeech={
        <Suspense fallback={<LoadingText />}>
          <Await resolve={partsOfSpeech}>
            {(partsOfSpeech) => (
              <PartOfSpeechList partsOfSpeech={partsOfSpeech ?? []} />
            )}
          </Await>
        </Suspense>
      }
      word={word}
    />
  );
};
