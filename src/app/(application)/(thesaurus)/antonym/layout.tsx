import { type Metadata } from "next";
import { type ReactNode } from "react";
import { createTitle } from "@/app/utility.js";
import { Layout } from "../Layout.jsx";

export const metadata: Metadata = { title: createTitle("Antonyms") };

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <Layout basePath="/antonym">{children}</Layout>
);
