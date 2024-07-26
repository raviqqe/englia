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
        Find word meanings with our <Highlight>lightning-fast search</Highlight>
        !
      </Headline>
      <Screenshot
        path="/definition/infinity?fake=true"
        width={width ? Number(width) : undefined}
      />
    </>
  );
};
