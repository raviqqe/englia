import { Headline } from "../Headline.jsx";
import { Highlight } from "../Highlight.jsx";
import { Screenshot } from "../Screenshot.jsx";

export const runtime = "experimental-edge";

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
