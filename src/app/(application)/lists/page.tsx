import { Metadata } from "next";
import { createTitle } from "@/app/utilities";
import { Page } from "./ClientPage";

export const metadata: Metadata = { title: createTitle(["Word Lists"]) };

export default (): JSX.Element => <Page />;
