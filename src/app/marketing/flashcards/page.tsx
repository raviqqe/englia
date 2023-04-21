import { Headline } from "../Headline";
import { Screenshot } from "../Screenshot";

export default (): JSX.Element => (
  <>
    <Headline>Master new words with our interactive flashcards!</Headline>
    <Screenshot path="/flashcard/list/-/word/astound?fake=true" />
  </>
);
