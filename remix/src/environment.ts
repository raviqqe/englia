import { optional, parse, string } from "valibot";

export const production: boolean = import.meta.env.PROD;

export const baseUrl: string =
  parse(optional(string()), import.meta.env.VITE_CF_PAGES_URL) ??
  import.meta.env.BASE_URL;
