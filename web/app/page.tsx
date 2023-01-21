import { Definition } from "@/components/Definition";
import { Meaning as MeaningDescription } from "@/components/MeaningDescription";
import { Meaning } from "@/components/Meaning";
import { MeaningList } from "@/components/MeaningList";
import { Word } from "@/components/Word";
import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher";

export default async () => {
  const word = "trivial";
  const definition = await new FreeDictionaryWordSearcher().search(word);

  return (
    <main>
      <Definition>
        <Word>{word}</Word>
        <MeaningList>
          {definition.meanings.map((meaning) => (
            <Meaning>
              <MeaningDescription>{meaning.description}</MeaningDescription>
            </Meaning>
          ))}
        </MeaningList>
      </Definition>
    </main>
  );
};
