import { type Metadata } from "next";
import { Page } from "./ClientPage.js";
import { createTitle } from "@/app/utilities.js";

export const runtime = "edge";

export const metadata: Metadata = { title: createTitle("Word Lists") };

export default (): JSX.Element => <Page />;
