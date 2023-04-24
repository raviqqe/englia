import { Headline } from "../Headline.js";
import { Screenshot } from "../Screenshot.js";

interface Props {
  searchParams?: Record<string, string>;
}

export default ({ searchParams }: Props): JSX.Element => (
  <>
    <Headline>
      Never lose track of your learning with automatic search history.
    </Headline>
    <Screenshot path="/history?fake=true" width={Number(searchParams?.width)} />
  </>
);
