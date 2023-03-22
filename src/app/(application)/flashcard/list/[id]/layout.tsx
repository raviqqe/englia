import { type ReactNode } from "react";
import { Layout } from "./ClientLayout";
import { WordListProvider } from "./hooks/word-list";

export const dynamic = "force-static";

interface Props {
  params: { id: string };
  children: ReactNode;
}

export default (props: Props): JSX.Element => (
  <WordListProvider id={props.params.id}>
    <Layout {...props} />
  </WordListProvider>
);
