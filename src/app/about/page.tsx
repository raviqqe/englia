import { type Metadata } from "next";
import { buildCanonicalUrl } from "../utilities.js";
import Page from "./[word]/page.jsx";

export const metadata: Metadata = {
  alternates: {
    canonical: buildCanonicalUrl("/about"),
  },
};

// @ts-expect-error server-component
export default (): JSX.Element => <Page params={{ word: "infinity" }} />;
