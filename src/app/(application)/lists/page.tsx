import { Metadata } from "next";
import { createTitle } from "@/app/utilities";
import { WordLists } from "./WordLists";

export const metadata: Metadata = { title: createTitle(["Lists"]) };

export default (): JSX.Element => <WordLists />;
