import { Page } from "./ClientPage";

interface Props {
  params: {
    id: string;
  };
}

export default (props: Props): JSX.Element => <Page {...props} />;
