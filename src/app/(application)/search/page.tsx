import { createTitle } from "@/app/utilities";
import { Metadata } from "next";
import Page from "./[word]/page";

export const metadata: Metadata = { title: createTitle(["Search"]) };

export default (): JSX.Element => <Page params={{ word: "" }} />;
