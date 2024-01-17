import { Headline } from "../Headline.jsx";
import { Highlight } from "../Highlight.jsx";
import { Screenshot } from "../Screenshot.jsx";

export const runtime = "experimental-edge";

interface Props {
  searchParams?: Record<string, string>;
}

export default ({ searchParams }: Props): JSX.Element => (
  <>
    <Headline>
      Master new words with our <Highlight>interactive flashcards</Highlight>!
    </Headline>
    <Screenshot
      path="/flashcard/list/-/word/astound?fake=true"
      width={Number(searchParams?.width)}
    />
  </>
);
