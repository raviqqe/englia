import { Metadata } from "next";
import Page from "./[word]/page.js";
import { createTitle } from "@/app/utilities";

export const metadata: Metadata = { title: createTitle(["Search"]) };

export default (): JSX.Element => <Page params={{ word: "" }} />;
