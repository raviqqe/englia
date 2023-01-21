import WordDefinition from "./WordDefinition";
import WordInput from "./WordInput";

export default () => (
  <main>
    <WordInput />
    {/* @ts-expect-error */}
    <WordDefinition word={""} />
  </main>
);
