import { Headline } from "../Headline";
import { Screenshot } from "../Screenshot";

interface Props {
  searchParams?: Record<string, string>;
}

export default ({ searchParams }: Props): JSX.Element => (
  <>
    <Headline>Create and organize word lists for easy reference.</Headline>
    <Screenshot path="/list/-?fake=true" width={Number(searchParams?.width)} />
  </>
);
