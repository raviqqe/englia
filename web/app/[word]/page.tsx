import WordDefinition from "../WordDefinition";
import SearchBar from "../SearchBar";

interface IProps {
  params: { word: string };
}

export default ({ params }: IProps) => (
  <main>
    <SearchBar />
    {/* @ts-expect-error */}
    <WordDefinition word={params.word} />
  </main>
);
