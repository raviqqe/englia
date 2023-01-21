import WordDefinition from "../WordDefinition";
import WordInput from "../WordInput";

interface IProps {
  params: { word: string };
}

export default ({ params }: IProps) => (
  <main>
    <WordInput />
    {/* @ts-expect-error */}
    <WordDefinition word={params.word} />
  </main>
);
