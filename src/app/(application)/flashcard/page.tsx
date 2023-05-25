import { type Metadata } from "next";
import { Page } from "./ClientPage.jsx";
import { createTitle } from "@/app/utilities.js";

export const runtime = "nodejs";

export const metadata: Metadata = { title: createTitle("Flashcards") };

export default (): JSX.Element => <Page />;
