import { Headline } from "../Headline.js";
import { Highlight } from "../Highlight.js";
import { Screenshot } from "../Screenshot.js";

export const runtime = "edge";

interface Props {
  searchParams?: Record<string, string>;
}

export default ({ searchParams }: Props): JSX.Element => (
  <>
    <Headline>
      Never lose track of your learning with{" "}
      <Highlight>automatic search history</Highlight>.
    </Headline>
    <Screenshot path="/history?fake=true" width={Number(searchParams?.width)} />
  </>
);
