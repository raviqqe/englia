import { type Metadata } from "next";
import { type ReactNode } from "react";
import { Layout } from "../Layout.jsx";
import { createTitle } from "@/app/utility.js";

export const dynamic = "force-static";

export const runtime = "nodejs";

export const metadata: Metadata = { title: createTitle("Antonyms") };

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <Layout basePath="/antonym">{children}</Layout>
);
