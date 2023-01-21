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
  const definition = await new FreeDictionaryWordSearcher().search(word);

  return (
    <Definition>
      <Word>{word}</Word>
      <MeaningList>
        {definition.meanings.map((meaning) => (
          <Meaning key={meaning.description}>
            <MeaningDescription>{meaning.description}</MeaningDescription>
          </Meaning>
        ))}
      </MeaningList>
    </Definition>
  );
};
