import { Metadata } from "next";
import { History } from "./History";
import { createTitle } from "@/app/utilities";

export const metadata: Metadata = { title: createTitle(["Search History"]) };

export default (): JSX.Element => <History />;
