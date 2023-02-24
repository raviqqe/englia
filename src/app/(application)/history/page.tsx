import { createTitle } from "@/app/utilities";
import { Metadata } from "next";
import History from "./History";

export const metadata: Metadata = { title: createTitle("Search History") };

export default (): JSX.Element => <History />;
