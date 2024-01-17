import { type Metadata } from "next";
import { createTitle } from "@/app/utility.js";

export const runtime = "experimental-edge";

export const metadata: Metadata = { title: createTitle("Examples") };

export default (): null => null;
