import { PartOfSpeechList } from "../WordDefinitionPreview/PartOfSpeechList.jsx";
import { WordDefinitionPreview as Preview } from "../WordDefinitionPreview.jsx";
import { serverApiClient } from "@/main/edge.js";

interface Props {
  word: string;
  prefetch?: boolean;
  synonymLinkDisabled?: boolean;
}

export const WordDefinitionPreview = async ({
  word,
  prefetch,
  synonymLinkDisabled,
}: Props): Promise<JSX.Element> => (
  <Preview
    description={
      (await serverApiClient.findSimpleWordDefinition(word)).description
    }
    partsOfSpeech={
      <PartOfSpeechList
        partsOfSpeech={await serverApiClient.listPartsOfSpeech(word)}
      />
    }
    prefetch={prefetch}
    synonymLinkDisabled={synonymLinkDisabled}
    word={word}
  />
);
