import { type Metadata } from "next";
import { createTitle } from "@/app/utilities.js";

export const runtime = "edge";

export const metadata: Metadata = { title: createTitle("Examples") };

export default (): null => null;
