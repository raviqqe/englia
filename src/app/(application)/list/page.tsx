import { type Metadata } from "next";
import { Page } from "./ClientPage";
import { createTitle } from "@/app/utilities";

export const runtime = "edge";

export const metadata: Metadata = { title: createTitle("Word Lists") };

export default (): JSX.Element => <Page />;
