import { redirect, type TypedResponse } from "@remix-run/server-runtime";

export const loader = (): TypedResponse<never> => redirect("/definition", 301);
