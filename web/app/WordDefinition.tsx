import { Definition } from "@/components/Definition";
import { Meaning as MeaningDescription } from "@/components/MeaningDescription";
import { Meaning } from "@/components/Meaning";
import { MeaningList } from "@/components/MeaningList";
import { Word } from "@/components/Word";
import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher";

interface IProps {
  word: string;
}

export default async ({ word }: IProps) => {
  return (
    <Definition>
      <Word>{word}</Word>
      <MeaningList>
        {(await new FreeDictionaryWordSearcher().search(word)).meanings.map(
          (meaning) => (
            <Meaning key={meaning.partOfSpeech}>
              <MeaningDescription>
                {meaning.definitions[0].definition}
              </MeaningDescription>
            </Meaning>
          )
        )}
      </MeaningList>
    </Definition>
  );
};
