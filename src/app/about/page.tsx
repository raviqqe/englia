import { Metadata } from "next";
import Page from "./[word]/page";
import { buildCanonicalUrl } from "../utilities";

export const metadata: Metadata = {
  alternates: {
    canonical: buildCanonicalUrl("/about"),
  },
};

// @ts-expect-error server-component
export default (): JSX.Element => <Page params={{ word: "infinity" }} />;
