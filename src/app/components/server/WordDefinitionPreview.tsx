import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.jsx";
import {
  WordDefinitionPreview as Preview,
  type Props as PreviewProps,
} from "../WordDefinitionPreview.jsx";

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

export const WordDefinitionPreview = ({
  word,
  ...props
}: Props): JSX.Element => (
  <Preview
    {...props}
    description={""}
    partsOfSpeech={<PartOfSpeechList partsOfSpeech={[]} />}
    word={word}
  />
);
