import { type JSX } from "react";
import { LoadingText } from "../LoadingText.js";
import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.js";
import {
  WordDefinitionPreview as Preview,
  type Props as PreviewProps,
} from "../WordDefinitionPreview.js";
import { WordDefinitionPreviewDescription } from "../WordDefinitionPreviewDescription.js";
import { useAsyncMemo } from "~/app/hooks/async-memo.js";
import { clientApiClient } from "~/main/client/client-api-client.js";

type Props = Pick<
  PreviewProps,
  "antonymLinkDisabled" | "className" | "synonymLinkDisabled" | "word"
>;

export const WordDefinitionPreview = ({
  word,
  ...props
}: Props): JSX.Element => {
  const definition = useAsyncMemo(
    () => clientApiClient.findSimpleWordDefinition(word),
    [word],
  );
  const partsOfSpeech = useAsyncMemo(
    () => clientApiClient.listPartsOfSpeech(word),
    [word],
  );

  return (
    <Preview
      {...props}
      description={
        definition ? (
          <WordDefinitionPreviewDescription>
            {definition?.description ?? ""}
          </WordDefinitionPreviewDescription>
        ) : (
          <LoadingText />
        )
      }
      partsOfSpeech={
        partsOfSpeech ? (
          <PartOfSpeechList partsOfSpeech={partsOfSpeech ?? []} />
        ) : (
          <LoadingText />
        )
      }
      word={word}
    />
  );
};
