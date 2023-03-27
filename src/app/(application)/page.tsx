import { redirect } from "next/navigation";
import { buildCanonicalUrl } from "@/app/utilities";
import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: buildCanonicalUrl("/"),
  },
};

export default (): never => redirect("/definition");
