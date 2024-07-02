import { type Metadata } from "next";
import { redirect } from "next/navigation.js";
import { buildCanonicalUrl } from "@/app/utility.js";

export const metadata: Metadata = {
  alternates: {
    canonical: buildCanonicalUrl("/definitions"),
  },
};

export default (): never => redirect("/definitions");
