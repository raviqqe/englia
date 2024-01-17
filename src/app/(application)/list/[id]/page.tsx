import { Page } from "./ClientPage.jsx";

export const runtime = "experimental-edge";

interface Props {
  params: { id: string };
}

export default (props: Props): JSX.Element => <Page {...props} />;
