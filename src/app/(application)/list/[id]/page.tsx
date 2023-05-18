import { Page } from "./ClientPage.jsx";

export const dynamic = "force-static";

interface Props {
  params: { id: string };
}

export default (props: Props): JSX.Element => <Page {...props} />;
