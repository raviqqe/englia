import { type Metadata } from "next";
import { redirect } from "next/navigation.js";
import { buildCanonicalUrl } from "@/app/utilities.js";

export const runtime = "nodejs";

export const metadata: Metadata = {
  alternates: {
    canonical: buildCanonicalUrl("/definition"),
  },
};

export default (): never => redirect("/definition");
