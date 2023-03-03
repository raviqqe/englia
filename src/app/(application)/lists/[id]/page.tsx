import { Page } from "./ClientPage";

// TODO Is this necessary to enable SSG?
export const generateStaticParams = (): never[] => [];

interface IProps {
  params: { id: string };
}

export default (props: IProps): JSX.Element => <Page {...props} />;
