import { Headline } from "../Headline.jsx";
import { Screenshot } from "../Screenshot.jsx";

interface Props {
  searchParams?: Record<string, string>;
}

export default ({ searchParams }: Props): JSX.Element => (
  <>
    <Headline>Create and organize word lists for easy reference.</Headline>
    <Screenshot path="/list/-?fake=true" width={Number(searchParams?.width)} />
  </>
);
