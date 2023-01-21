import { Definition } from "@/components/Definition";
import { Meaning as MeaningDefinition } from "@/components/MeaningDefinition";
import { Meaning } from "@/components/Meaning";
import { MeaningList } from "@/components/MeaningList";
import { Word } from "@/components/Word";
import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher";
import PartOfSpeech from "@/components/PartOfSpeech";

interface IProps {
  word: string;
}

export default async ({ word }: IProps) => {
  return (
    <Definition>
      <Word>{word}</Word>
      <MeaningList>
        {(await new FreeDictionaryWordSearcher().search(word)).meanings.map(
          ({ partOfSpeech, definitions }) => (
            <Meaning key={partOfSpeech}>
              <PartOfSpeech>{partOfSpeech}</PartOfSpeech>
              <MeaningDefinition>
                {definitions[0].description}
              </MeaningDefinition>
            </Meaning>
          )
        )}
      </MeaningList>
    </Definition>
  );
};
