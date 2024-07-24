import { Page } from "./ClientPage.js";

interface Props {
  params: { id: string };
}

export default (props: Props): JSX.Element => <Page {...props} />;
