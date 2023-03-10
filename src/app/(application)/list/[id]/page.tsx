import { Page } from "./ClientPage";

export const dynamic = "force-static";

interface IProps {
  params: { id: string };
}

export default (props: IProps): JSX.Element => <Page {...props} />;
