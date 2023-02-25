import { Metadata } from "next";
import { createTitle } from "@/app/utilities";
import { WordLists } from "./WordLists";

export const metadata: Metadata = { title: createTitle(["Word Lists"]) };

export default (): JSX.Element => <WordLists />;
