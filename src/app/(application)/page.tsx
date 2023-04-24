import { type Metadata } from "next";
import { redirect } from "next/navigation";
import { buildCanonicalUrl } from "@/app/utilities.js";

export const metadata: Metadata = {
  alternates: {
    canonical: buildCanonicalUrl("/definition"),
  },
};

export default (): never => redirect("/definition");
