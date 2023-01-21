import { Definition } from "@/components/Definition";
import { Meaning } from "@/components/Meaning";
import { MeaningItem } from "@/components/MeaningItem";
import { MeaningList } from "@/components/MeaningList";
import { Word } from "@/components/Word";

export default () => (
  <main>
    <Definition>
      <Word>Foo</Word>
      <MeaningList>
        <MeaningItem>
          <Meaning>Not bar nor baz.</Meaning>
        </MeaningItem>
      </MeaningList>
    </Definition>
  </main>
);
