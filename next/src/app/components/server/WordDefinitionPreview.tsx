import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.jsx";
import {
  WordDefinitionPreview as Preview,
  type Props as PreviewProps,
} from "../WordDefinitionPreview.jsx";
import { WordDefinitionPreviewDescription } from "../WordDefinitionPreviewDescription.jsx";
import { partOfSpeechLister } from "@/main/edge/part-of-speech-lister.js";
import { simpleWordDefinitionFinder } from "@/main/edge/simple-word-definition-finder.js";

interface Props
  extends Pick<
    PreviewProps,
    | "className"
    | "word"
    | "title"
    | "synonymLinkDisabled"
    | "antonymLinkDisabled"
  > {
  descriptionFull?: boolean;
  foldable?: boolean;
}

export const WordDefinitionPreview = async ({
  descriptionFull,
  word,
  ...props
}: Props): Promise<JSX.Element | null> => {
  const definition = await simpleWordDefinitionFinder.find(word);

  // TODO Use the `notFound` function when it is fixed.
  return definition ? (
    <Preview
      {...props}
      description={
        <WordDefinitionPreviewDescription full={descriptionFull}>
          {definition.description}
        </WordDefinitionPreviewDescription>
      }
      partsOfSpeech={
        <PartOfSpeechList
          partsOfSpeech={(await partOfSpeechLister.list(word)) ?? []}
        />
      }
      word={word}
    />
  ) : null;
};
