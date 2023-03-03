import { type Metadata } from "next";
import { Page } from "./ClientPage.js";
import { createTitle } from "@/app/utilities.js";

export const metadata: Metadata = { title: createTitle(["Search History"]) };

export default (): JSX.Element => <Page />;
