import { useSearchParams } from "@remix-run/react";
import { Headline } from "../marketing/Headline.js";
import { Highlight } from "../marketing/Highlight.js";
import { Screenshot } from "../marketing/Screenshot.js";

export default (): JSX.Element => {
  const [parameters] = useSearchParams();
  const width = parameters.get("width");

  return (
    <>
      <Headline>
        Master new words with our <Highlight>interactive flashcards</Highlight>!
      </Headline>
      <Screenshot
        path="/flashcard/list/-/word/astound?fake=true"
        width={width ? Number(width) : undefined}
      />
    </>
  );
};
