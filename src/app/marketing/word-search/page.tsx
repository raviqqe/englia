import { Headline } from "../Headline.jsx";
import { Screenshot } from "../Screenshot.jsx";

interface Props {
  searchParams?: Record<string, string>;
}

export default ({ searchParams }: Props): JSX.Element => (
  <>
    <Headline>
      Find word meanings quickly with our lightning-fast search!
    </Headline>
    <Screenshot
      path="/definition/infinity?fake=true"
      width={Number(searchParams?.width)}
    />
  </>
);
