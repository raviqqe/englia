import { Headline } from "../Headline.jsx";
import { Screenshot } from "../Screenshot.jsx";

interface Props {
  searchParams?: Record<string, string>;
}

export default ({ searchParams }: Props): JSX.Element => (
  <>
    <Headline>Master new words with our interactive flashcards!</Headline>
    <Screenshot
      path="/flashcard/list/-/word/astound?fake=true"
      width={Number(searchParams?.width)}
    />
  </>
);
