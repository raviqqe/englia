import { type Metadata } from "next";
import { Page } from "./ClientPage";
import { createTitle } from "@/app/utilities";

export const dynamic = "force-static";

export const metadata: Metadata = { title: createTitle("Flashcards") };

interface IProps {
  params: { id: string };
}

export default (props: IProps): JSX.Element => <Page {...props} />;
