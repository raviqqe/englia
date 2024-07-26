import { Headline } from "../marketing/Headline.js";
import { Highlight } from "../marketing/Highlight.js";
import { Screenshot } from "../marketing/Screenshot.js";
import { useScreenshotWidth } from "../marketing/hooks/screenshot.js";

export default (): JSX.Element => {
  const width = useScreenshotWidth();

  return (
    <>
      <Headline>
        Create and organize <Highlight>word lists</Highlight> for easy
        reference.
      </Headline>
      <Screenshot
        path="/list/-?fake=true"
        width={width ? Number(width) : undefined}
      />
    </>
  );
};
