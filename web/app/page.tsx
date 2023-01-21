import { Definition } from "@/components/Definition";
import { Meaning } from "@/components/Meaning";
import { MeaningItem } from "@/components/MeaningItem";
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
          <MeaningItem>
            <Meaning>Not bar nor baz.</Meaning>
          </MeaningItem>
        </MeaningList>
      </Definition>
    </main>
  );
};
