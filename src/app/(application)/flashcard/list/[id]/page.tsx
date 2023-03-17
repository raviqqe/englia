import { type Metadata } from "next";
import { Page } from "./ClientPage";
import { createTitle } from "@/app/utilities";

export const metadata: Metadata = { title: createTitle("Flashcards") };

export default (): JSX.Element => <Page />;
