import { Page } from "./ClientPage.jsx";

interface Props {
  params: { id: string };
}

export default (props: Props): JSX.Element => <Page {...props} />;
