import { Headline } from "../Headline.jsx";
import { Highlight } from "../Highlight.jsx";
import { Screenshot } from "../Screenshot.jsx";

export const runtime = "nodejs";

interface Props {
  searchParams?: Record<string, string>;
}

export default ({ searchParams }: Props): JSX.Element => (
  <>
    <Headline>
      Find word meanings with our <Highlight>lightning-fast search</Highlight>!
    </Headline>
    <Screenshot
      path="/definition/infinity?fake=true"
      width={Number(searchParams?.width)}
    />
  </>
);
