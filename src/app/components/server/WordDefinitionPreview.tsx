import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.jsx";
import {
  WordDefinitionPreview as Preview,
  type Props as PreviewProps,
} from "../WordDefinitionPreview.jsx";
import { serverApiClient } from "@/main/edge.js";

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
    description={
      (await serverApiClient.findSimpleWordDefinition(word)).description
    }
    partsOfSpeech={
      <PartOfSpeechList
        partsOfSpeech={await serverApiClient.listPartsOfSpeech(word)}
      />
    }
    word={word}
  />
);
