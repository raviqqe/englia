import { Page } from "./ClientPage.js";

export const dynamic = "force-static";

interface Props {
  params: { id: string };
}

export default (props: Props): JSX.Element => <Page {...props} />;
