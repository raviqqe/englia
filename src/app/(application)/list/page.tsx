import { type Metadata } from "next";
import { Page } from "./ClientPage.jsx";
import { createTitle } from "@/app/utility.js";

export const runtime = "experimental-edge";

export const metadata: Metadata = { title: createTitle("Word Lists") };

export default (): JSX.Element => <Page />;
