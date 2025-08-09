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
        Never lose track of your learning with{" "}
        <Highlight>automatic search history</Highlight>.
      </Headline>
      <Screenshot path="/history?fake=true" width={width} />
    </>
  );
};
