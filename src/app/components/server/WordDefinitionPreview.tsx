import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.js";
import {
  WordDefinitionPreview as Preview,
  type Props as PreviewProps,
} from "../WordDefinitionPreview.js";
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
}: Props): Promise<JSX.Element> => (
  <Preview
    {...props}
    description={(await simpleWordDefinitionFinder.find(word)).description}
    partsOfSpeech={
      <PartOfSpeechList partsOfSpeech={await partOfSpeechLister.list(word)} />
    }
    word={word}
  />
);
