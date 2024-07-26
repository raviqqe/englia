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
        Never lose track of your learning with{" "}
        <Highlight>automatic search history</Highlight>.
      </Headline>
      <Screenshot
        path="/history?fake=true"
        width={width ? Number(width) : undefined}
      />
    </>
  );
};
