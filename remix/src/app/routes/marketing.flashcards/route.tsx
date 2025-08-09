import type { JSX } from "react";
import { Headline } from "../marketing/Headline.js";
import { Highlight } from "../marketing/Highlight.js";
import { useScreenshotWidth } from "../marketing/hooks/screenshot.js";
import { Screenshot } from "../marketing/Screenshot.js";

export default (): JSX.Element => {
  const width = useScreenshotWidth();

  return (
    <>
      <Headline>
        Master new words with our <Highlight>interactive flashcards</Highlight>!
      </Headline>
      <Screenshot
        path="/flashcard/list/-/word/astound?fake=true"
        width={width}
      />
    </>
  );
};
