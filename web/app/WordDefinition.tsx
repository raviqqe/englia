import { WordDefinition } from "@/components/WordDefinition";
import { MeaningDefinition } from "@/components/MeaningDefinition";
import { Meaning } from "@/components/Meaning";
import { MeaningList } from "@/components/MeaningList";
import { Word } from "@/components/Word";
import { FreeDictionaryWordSearcher } from "@/infrastructure/free-dictionary-word-searcher";
import { PartOfSpeech } from "@/components/PartOfSpeech";
import { MeaningDefinitionList } from "@/components/MeaningDefinitionList";
import { EmptyResult } from "@/components/EmptyResult";

interface IProps {
  word: string;
}

export default async ({ word }: IProps) => {
  const definition = await new FreeDictionaryWordSearcher().search(word);

  return definition ? (
    <WordDefinition>
      <Word>{word}</Word>
      <MeaningList>
        {definition.meanings.map(({ partOfSpeech, definitions }) => (
          <Meaning key={partOfSpeech}>
            <PartOfSpeech>{partOfSpeech}</PartOfSpeech>
            <MeaningDefinitionList>
              {definitions.map((definition) => (
                <MeaningDefinition key={definition.description}>
                  {definition.description}
                </MeaningDefinition>
              ))}
            </MeaningDefinitionList>
          </Meaning>
        ))}
      </MeaningList>
    </WordDefinition>
  ) : (
    <EmptyResult />
  );
};
