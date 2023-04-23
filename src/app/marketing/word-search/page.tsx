import { Headline } from "../Headline";
import { Screenshot } from "../Screenshot";

export default (): JSX.Element => (
  <>
    <Headline>
      Find word meanings quickly with our lightning-fast search!
    </Headline>
    <Screenshot path="/definition/infinity?fake=true" />
  </>
);
