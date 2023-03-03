import { type Metadata } from "next";
import Page from "./[word]/page.js";
import { createTitle } from "@/app/utilities.js";

export const metadata: Metadata = { title: createTitle(["Search"]) };

export default (): JSX.Element => <Page params={{ word: "" }} />;
