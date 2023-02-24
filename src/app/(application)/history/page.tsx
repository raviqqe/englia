import { createTitle } from "@/app/utilities";
import { Metadata } from "next";
import History from "./History";

export const metadata: Metadata = { title: createTitle(["History"]) };

export default (): JSX.Element => <History />;
