import { type Metadata } from "next";
import { Layout } from "./ClientLayout";
import { createTitle } from "@/app/utilities";
import { ReactNode } from "react";

export const dynamic = "force-static";

export const metadata: Metadata = { title: createTitle("Flashcards") };

interface Props {
  params: { id: string };
  children: ReactNode;
}

export default (props: Props): JSX.Element => <Layout {...props} />;
