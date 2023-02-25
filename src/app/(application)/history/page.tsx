import { Metadata } from "next";
import { Page } from "./ClientPage";
import { createTitle } from "@/app/utilities";

export const metadata: Metadata = { title: createTitle(["History"]) };

export default (): JSX.Element => <Page />;
