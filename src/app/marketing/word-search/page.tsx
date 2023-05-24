import { Headline } from "../Headline";
import { Highlight } from "../Highlight";
import { Screenshot } from "../Screenshot";

export const runtime = "edge";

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
