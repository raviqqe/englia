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
        Find word meanings with our <Highlight>lightning-fast search</Highlight>
        !
      </Headline>
      <Screenshot path="/definition/infinity?fake=true" width={width} />
    </>
  );
};
