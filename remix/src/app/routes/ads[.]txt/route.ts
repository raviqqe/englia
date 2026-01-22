import configuration from "@dictionary/application/configuration";
import { redirect } from "react-router";

export const loader = (): Response => redirect(configuration.ezoic.adsTxt);
