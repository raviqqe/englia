import { Metadata } from "next";
import { History } from "./History";
import { createTitle } from "@/app/utilities";

export const metadata: Metadata = { title: createTitle(["History"]) };

export default (): JSX.Element => <History />;
