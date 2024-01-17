import { type Metadata } from "next";
import { redirect } from "next/navigation.js";
import { buildCanonicalUrl } from "@/app/utility.js";

export const runtime = "experimental-edge";

export const metadata: Metadata = {
  alternates: {
    canonical: buildCanonicalUrl("/definition"),
  },
};

export default (): never => redirect("/definition");
