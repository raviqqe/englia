import { Headline } from "../Headline.js";
import { Highlight } from "../Highlight.js";
import { Screenshot } from "../Screenshot.js";

export const runtime = "edge";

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
