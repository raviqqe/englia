import { Page } from "./ClientPage.js";

export const runtime = "edge";

interface Props {
  params: { id: string };
}

export default (props: Props): JSX.Element => <Page {...props} />;
