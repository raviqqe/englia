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
