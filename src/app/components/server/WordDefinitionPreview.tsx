import { notFound } from "next/navigation.js";
import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.jsx";
import {
  WordDefinitionPreview as Preview,
  type Props as PreviewProps,
} from "../WordDefinitionPreview.jsx";
import { partOfSpeechLister } from "@/main/edge/part-of-speech-lister.js";
import { simpleWordDefinitionFinder } from "@/main/edge/simple-word-definition-finder.js";

interface Props
  extends Pick<
    PreviewProps,
    | "word"
    | "title"
    | "descriptionFull"
    | "prefetch"
    | "synonymLinkDisabled"
    | "antonymLinkDisabled"
  > {}

export const WordDefinitionPreview = async ({
  word,
  ...props
}: Props): Promise<JSX.Element> => {
  const definition = await simpleWordDefinitionFinder.find(word);

  if (!definition) {
    notFound();
  }

  return (
    <Preview
      {...props}
      description={definition.description}
      partsOfSpeech={
        <PartOfSpeechList partsOfSpeech={await partOfSpeechLister.list(word)} />
      }
      word={word}
    />
  );
};
