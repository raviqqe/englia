import { Suspense, useMemo } from "react";
import {
  FoldableWordDefinitionPreview as Preview,
  type Props as PreviewProps,
} from "../FoldableWordDefinitionPreview.js";
import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.js";
import { WordDefinitionPreviewDescription } from "../WordDefinitionPreviewDescription.js";
import { partOfSpeechLister } from "~/main/edge/part-of-speech-lister.js";
import { simpleWordDefinitionFinder } from "~/main/edge/simple-word-definition-finder.js";
import { Await } from "@remix-run/react";
import { LoadingText } from "../LoadingText.js";
import utilityStyles from "~/app/utility.module.css";
import configuration from "@dictionary/application/configuration";
import classNames from "classnames";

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
    () => simpleWordDefinitionFinder.find(word),
    [word],
  );
  const partsOfSpeech = useMemo(() => partOfSpeechLister.list(word), [word]);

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
