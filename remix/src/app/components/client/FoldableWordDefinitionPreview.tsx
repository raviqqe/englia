import configuration from "@dictionary/application/configuration";
import classNames from "classnames";
import { type JSX } from "react";
import {
  FoldableWordDefinitionPreview as Preview,
  type Props as PreviewProps,
} from "../FoldableWordDefinitionPreview.js";
import { LoadingText } from "../LoadingText.js";
import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.js";
import { WordDefinitionPreviewDescription } from "../WordDefinitionPreviewDescription.js";
import { useAsyncMemo } from "~/app/hooks/async-memo.js";
import utilityStyles from "~/app/utility.module.css";
import { clientApiClient } from "~/main/client/client-api-client.js";

type Props = Pick<
  PreviewProps,
  "antonymLinkDisabled" | "className" | "synonymLinkDisabled" | "word"
>;

export const FoldableWordDefinitionPreview = ({
  className,
  word,
  ...props
}: Props): JSX.Element | null => {
  const definition = useAsyncMemo(
    () => clientApiClient.findSimpleWordDefinition(word),
    [word],
  );
  const partsOfSpeech = useAsyncMemo(
    () => clientApiClient.listPartsOfSpeech(word),
    [word],
  );

  return definition === undefined ? (
    <Preview
      {...props}
      className={classNames(className, utilityStyles.loading)}
      description={
        <WordDefinitionPreviewDescription full>
          {configuration.default.description}
        </WordDefinitionPreviewDescription>
      }
      partsOfSpeech={
        <PartOfSpeechList partsOfSpeech={configuration.default.partsOfSpeech} />
      }
      word={word}
    />
  ) : definition ? (
    <Preview
      {...props}
      className={className}
      description={
        <WordDefinitionPreviewDescription full>
          {definition.description}
        </WordDefinitionPreviewDescription>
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
  ) : null;
};
