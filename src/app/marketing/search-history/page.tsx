import { Headline } from "../Headline";
import { Screenshot } from "../Screenshot";

export default (): JSX.Element => (
  <>
    <Headline>
      Never lose track of your past searches with automatic search history.
    </Headline>
    <Screenshot path="/history?fake=true" />
  </>
);
