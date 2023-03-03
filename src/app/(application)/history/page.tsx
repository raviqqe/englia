import { type Metadata } from "next";
import { Page } from "./ClientPage";
import { createTitle } from "@/app/utilities";

export const metadata: Metadata = { title: createTitle(["Search History"]) };

export default (): JSX.Element => <Page />;
