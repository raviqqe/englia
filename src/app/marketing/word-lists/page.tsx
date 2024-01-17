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
      Create and organize <Highlight>word lists</Highlight> for easy reference.
    </Headline>
    <Screenshot path="/list/-?fake=true" width={Number(searchParams?.width)} />
  </>
);
