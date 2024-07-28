import configuration from "@dictionary/application/configuration";
import { Await } from "@remix-run/react";
import classNames from "classnames";
import { Suspense, useMemo } from "react";
import {
  FoldableWordDefinitionPreview as Preview,
  type Props as PreviewProps,
} from "../FoldableWordDefinitionPreview.js";
import { LoadingText } from "../LoadingText.js";
import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.js";
import { WordDefinitionPreviewDescription } from "../WordDefinitionPreviewDescription.js";
import utilityStyles from "~/app/utility.module.css";
import { clientApiClient } from "~/main/client/client-api-client.js";

type Props = Pick<
  PreviewProps,
  "className" | "word" | "synonymLinkDisabled" | "antonymLinkDisabled"
>;

export const FoldableWordDefinitionPreview = ({
  className,
  word,
  ...props
}: Props): JSX.Element | null => {
  const definition = useMemo(
    () => clientApiClient.findSimpleWordDefinition(word),
    [word],
  );
  const partsOfSpeech = useMemo(
    () => clientApiClient.listPartsOfSpeech(word),
    [word],
  );

  return (
    <Suspense
      fallback={
        <Preview
          {...props}
          className={classNames(className, utilityStyles.loading)}
          description={
            <WordDefinitionPreviewDescription full>
              {configuration.default.description}
            </WordDefinitionPreviewDescription>
          }
          partsOfSpeech={
            <PartOfSpeechList
              partsOfSpeech={configuration.default.partsOfSpeech}
            />
          }
          word={word}
        />
      }
    >
      <Await resolve={definition}>
        {(definition) =>
          definition ? (
            <Preview
              {...props}
              className={className}
              description={
                <WordDefinitionPreviewDescription full>
                  {definition.description}
                </WordDefinitionPreviewDescription>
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
          ) : null
        }
      </Await>
    </Suspense>
  );
};
