import { type Metadata } from "next";
import { type ReactNode } from "react";
import { Layout } from "./ClientLayout";
import { WordListProvider } from "./hooks/word-list";
import { createTitle } from "@/app/utilities";

export const dynamic = "force-static";

export const metadata: Metadata = { title: createTitle("Flashcards") };

interface Props {
  params: { id: string };
  children: ReactNode;
}

export default (props: Props): JSX.Element => (
  <WordListProvider id={props.params.id}>
    <Layout {...props} />
  </WordListProvider>
);
