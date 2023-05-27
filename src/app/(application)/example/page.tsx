import { type Metadata } from "next";
import { createTitle } from "@/app/utilities.js";

export const runtime = "nodejs";

export const metadata: Metadata = { title: createTitle("Examples") };

export default (): null => null;
