import { type Metadata } from "next";
import { redirect } from "next/navigation";
import { buildCanonicalUrl } from "@/app/utilities";

export const metadata: Metadata = {
  alternates: {
    canonical: buildCanonicalUrl("/"),
  },
};

export default (): never => redirect("/definition");
