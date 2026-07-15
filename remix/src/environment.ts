import configuration from "@dictionary/application/configuration";
import { optional, parse, string } from "valibot";

export const production: boolean = import.meta.env.PROD;

export const baseUrl: string =
  parse(optional(string()), import.meta.env.VITE_WORKERS_CI_BRANCH) === "main"
    ? `https://${configuration.domain.main}`
    : import.meta.env.BASE_URL;
